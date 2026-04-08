from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.comment import CommentCreate, CommentResponse
from app.services import comment_service

# 댓글 목록/작성: POST /posts/{post_id}/comments
posts_router = APIRouter(prefix="/posts/{post_id}/comments", tags=["Comments"])

# 댓글 삭제: DELETE /comments/{id}
router = APIRouter(prefix="/comments", tags=["Comments"])


@posts_router.get("/", response_model=list[CommentResponse])
def get_comments(post_id: int, db: Session = Depends(get_db)):
    """GET /posts/{post_id}/comments"""
    return comment_service.get_comments(db, post_id)


@posts_router.post("/", response_model=CommentResponse)
def create_comment(
    post_id: int,
    request: CommentCreate,
    user_id: int,
    db: Session = Depends(get_db),
):
    """POST /posts/{post_id}/comments?user_id=1"""
    try:
        return comment_service.create_comment(db, user_id, post_id, request)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@router.delete("/{comment_id}")
def delete_comment(
    comment_id: int,
    user_id: int,
    db: Session = Depends(get_db),
):
    """DELETE /comments/{comment_id}?user_id=1"""
    try:
        comment_service.delete_comment(db, user_id, comment_id)
        return {"message": "댓글이 삭제되었습니다"}
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except PermissionError as e:
        raise HTTPException(status_code=403, detail=str(e))
