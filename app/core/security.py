"""
security.py — 보안 유틸리티

bcrypt 비밀번호 해싱과 JWT 토큰 생성/검증을 담당한다.
FastAPI에 의존하지 않는 순수 함수들만 있다.
"""

import os
from datetime import datetime, timedelta, timezone

from jose import jwt
from passlib.context import CryptContext

# ── bcrypt 설정 ──
# schemes=["bcrypt"]: bcrypt 알고리즘으로 해싱
# deprecated="auto": 구버전 알고리즘으로 해시된 비밀번호를 자동으로 감지
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# ── JWT 설정 ──
# SECRET_KEY: 토큰 서명에 사용하는 비밀 키 (.env에서 불러옴)
# ALGORITHM: JWT 서명 알고리즘 (HS256 = HMAC + SHA-256)
# ACCESS_TOKEN_EXPIRE_MINUTES: 토큰 만료 시간 (24시간)
SECRET_KEY = os.getenv("SECRET_KEY", "changeme-please-set-in-env")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24


def hash_password(password: str) -> str:
    """평문 비밀번호를 bcrypt로 해싱해서 반환"""
    return pwd_context.hash(password)


def verify_password(plain: str, hashed: str) -> bool:
    """평문 비밀번호와 해시된 비밀번호가 일치하는지 확인"""
    return pwd_context.verify(plain, hashed)


def create_access_token(user_id: int, role: str) -> str:
    """
    JWT 액세스 토큰 생성

    payload:
    - sub: user_id (토큰의 주체)
    - role: 유저 권한 (user / admin)
    - exp: 만료 시각
    """
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    payload = {
        "sub": str(user_id),
        "role": role,
        "exp": expire,
    }
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)


def decode_access_token(token: str) -> dict:
    """
    JWT 토큰을 디코딩해서 payload 반환
    토큰이 유효하지 않거나 만료된 경우 JWTError가 발생한다
    """
    return jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
