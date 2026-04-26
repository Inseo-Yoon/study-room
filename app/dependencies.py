"""
dependencies.py — FastAPI 공통 의존성

get_current_user: Authorization 헤더의 JWT 토큰을 검증하고 현재 유저를 반환
admin_required:  현재 유저가 admin인지 확인

사용법 (Router에서):
    from app.dependencies import get_current_user, admin_required

    # 로그인한 유저라면 누구나
    @router.get("/me")
    def me(current_user = Depends(get_current_user)):
        ...

    # admin만 접근 가능
    @router.delete("/users/{id}")
    def delete_user(current_user = Depends(admin_required)):
        ...
"""

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from jose import JWTError
from sqlalchemy.orm import Session

from app.core.security import decode_access_token
from app.database import get_db
from app.repositories import user_repo

bearer = HTTPBearer()


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(bearer),
    db: Session = Depends(get_db),
):
    """
    JWT 토큰을 검증하고 현재 로그인한 유저 객체를 반환한다.

    요청 헤더:
        Authorization: Bearer <token>

    토큰이 없거나 유효하지 않으면 401 반환
    토큰은 유효하지만 유저가 DB에 없으면 404 반환
    """
    try:
        payload = decode_access_token(credentials.credentials)
        user_id = int(payload["sub"])
    except (JWTError, KeyError, ValueError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="유효하지 않은 토큰입니다",
        )

    user = user_repo.get_user_by_id(db, user_id)
    if user is None:
        raise HTTPException(status_code=404, detail="유저를 찾을 수 없습니다")

    return user


def admin_required(current_user=Depends(get_current_user)):
    """
    현재 유저의 role이 'admin'인지 확인한다.
    admin이 아니면 403 반환.
    """
    if current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="관리자만 접근할 수 있습니다",
        )
    return current_user
