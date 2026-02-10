from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class SynthesisRequest(BaseModel):
    user_id: str
    content: str
    format: str = "summary"
    depth: str = "detailed"

class SynthesisResponse(BaseModel):
    id: str
    status: str
    blocks: List[Dict[str, Any]]
    message: Optional[str] = None
