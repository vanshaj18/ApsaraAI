from pydantic import BaseModel, Field
from typing import List, Optional

class ContentPolicyViolation(BaseModel):
    position_violated: str = Field(..., description="Give the paragraph") 
    which_policy: dict = Field(..., description="Give a dict with key as policy number and value as policy description")
    improvement: str = Field(..., description="Suggest improvements in the content to adhere to the policy")

class ConentReviewResponse(BaseModel):
    review_response: list[ContentPolicyViolation]