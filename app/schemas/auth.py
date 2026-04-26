from pydantic import BaseModel, ConfigDict


class SignupRequest(BaseModel):
    email: str
    username: str
    password: str
    nickname: str


class SignupResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    email: str
    username: str
    nickname: str


class LoginRequest(BaseModel):
    email: str
    password: str


class LoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
