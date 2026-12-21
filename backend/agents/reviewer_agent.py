import logging
from agents.policies_agent.policy_agent import PolicyAgent

class ReviewerAgent():
    """
    ReviewerAgent is responsible for reviewing generated content based on predefined policies.
    Args:
        model_name (str): The name of the model used for reviewing content.

    Methods: 
        - Review content: 
        - Review creatives: 
   
    Given the content to review and the model name, ReviewerAgent will review the 
    generated content according to the policies and provide the result.
    """

    def __init__(self, model_name):
        self.model_name = model_name

        self.policy_agent = PolicyAgent(
            self.model_name
        )

    
        # Reviewing the Content and Creatives
        # call the policy agent, pass the 
        # content to verify the content as per
        # policy.
        # Review generated content

    def review_content_and_give_feedback(
            self,
            content_to_review: str
    ): 
        try:
            content_review_result = self.policy_agent.review_content_as_per_policy(
                content_to_review=content_to_review
            )
            return content_review_result
        
        except Exception as e:
            logging.error(f" Error while reviewing content: {e}")
            return None
        
    # def review_creatives_and_give_feedback(
    #         self, 
    #         creatives_path: str
    # ):
    #     try: 
    #         creatives_review_result = self.policy_agent.