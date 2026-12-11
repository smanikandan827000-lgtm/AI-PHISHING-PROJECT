from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel

from backend.app.database.connection import get_db
from backend.app.database.models import ScanHistory
from backend.app.database.services.url_analyzer import analyze_url

router = APIRouter()


class ScanRequest(BaseModel):
    url: str


@router.post("/scan")
def scan_website(
    request: ScanRequest,
    db: Session = Depends(get_db)
):
    result = analyze_url(request.url)

    new_scan = ScanHistory(
        url=request.url,
        status=result["status"],
        risk_score=result["risk_score"],
        reasons=",".join(result["reasons"])
    )

    db.add(new_scan)
    db.commit()
    db.refresh(new_scan)

    return {
        "id": new_scan.id,
        "url": request.url,
        **result
    }
@router.get("/history")
def get_scan_history(db: Session = Depends(get_db)):
    scans = db.query(ScanHistory).order_by(ScanHistory.id.desc()).all()
    return scans
@router.get("/latest")
def get_latest_scan(db: Session = Depends(get_db)):
    scan = db.query(ScanHistory).order_by(
        ScanHistory.id.desc()
    ).first()

    if scan is None:
        return {"message": "No scans found"}

    return {
        "id": scan.id,
        "url": scan.url,
        "status": scan.status,
        "risk_score": scan.risk_score,
        "reasons": scan.reasons.split(", ") if scan.reasons else [],
        "scanned_at": scan.scanned_at
    }