# The CRM Reviewer agent will bring the generated contents from both 
# the content agent and the creative agent. Content agent will give the 
# list of generated content the one asked for and the creatives corresponding
# to the content prompt given. 
# Once both are generated, it is collected in
# the reviewer and then sends to the manager agent which reviews both the 
# content and creatives based on the policies. If either of the content or
# creative are not as per policies, the corresponding one is send back to the 
# reviewer which then regenerates with the improved prompt.

from typing import Optional
from agents.content_agents.content_agent import ContentAgent
from agents.content_agents.creative_agent import CreativeAgent
from agents.policies_agent.policy_agent import PolicyAgent

class CRMManager():
    """
        The CRMManager class is designed to collect content and creatives required for marketing
        from the content and creatives agents, and checks for adherence to policy before submitting further.
        
            CONTENT_TYPES = [
                "blog",
                "x_post",
                "facebook",
                "instagram",
                "banner",
                "notification"
            ]

            @staticmethod
            def example_usage():
                # Example usage of CRMManager:
                model_name = "gpt-4"
                content_prompt = "Announce our new product launch"
                content_type = "blog"  # Choose from: blog, x_post, facebook, instagram, banner, notification
                creatives_required = True
            
                reviewer = CRMManager(
                    model_name=model_name,
                    content_prompt=content_prompt,
                    content_type=content_type,
                    creatives_required=creatives_required
                )
        
            # Collect content and creatives
            reviewer.collect_content_creatives()
    """

    def __init__(self,
            model_name: str,
            content_prompt: str,
            content_type: str,
            creatives_prompt: Optional[str] = None,
            creatives_type: Optional[str] = None,
            creatives_required: Optional[bool] = False,  
        ):

        self.__init_prompt(
            model_name,
            content_prompt, 
            content_type,
            creatives_prompt,
            creatives_type,
            creatives_required
        )

        self.content_agent = ContentAgent(
                self.model_name,
                self.content_prompt,
                self.content_type,
        )
    def __init_prompt(
            self,  
            model_name,
            content_prompt: str, 
            content_type: str,
            creatives_prompt: Optional[str] = None,
            creatives_type: Optional[str] = None,
            required_creatives: Optional[bool] = False           
        ):
        self.model_name = model_name
        self.content_prompt = content_prompt
        self.content_type = content_type
        self.creatives_prompt = creatives_prompt
        self.creatives_type = creatives_type
        self.required_creatives = required_creatives

    def collect_content_creatives(self):
        # call the content agent with relevant prompts, also need to check
        # if the asked prompt is None. Cannot call the content agent without
        # giving explicit prompts for generating content
        
        # Generatig & Collecting the Content
        generated_content = self.content_agent.generate_content()
        
        generated_creative = None
        if self.required_creatives:
            generated_creative = CreativeAgent(
                generated_content
            )


        return generated_content, generated_creative