import sys
from agno.agent import Agent, RunResponse
from dotenv import load_dotenv
from agents.content_agents.content_classes import FacebookPostList, InstagramPostList, LinkedinPostList, XPostList, Banner, blogList, Notification
from content_agent_prompts import agents_config, tasks_config
from error_handling.error_handling import ErrorHandling

errorHandling = ErrorHandling()

class ContentAgent():
    """
        A class executing the content agent
    """
    def __init__(self, model_name, 
            content_prompt,
            content_type 
        ):
        load_dotenv()
        self.__init_prompts(
            model_name, 
            content_prompt,
            content_type
        )

        self.blog_content_Agent = Agent(
            model = f"{model_name}",
            name="Blog Content Agent",
            description = f""" {
                agents_config['blog_generator_agent']['role'] 
                - {agents_config['blog_generator_agent']['goal']}
            }""",
            response_model = blogList
        )
        self.x_content_Agent = Agent(
            model = f"{model_name}",
            name = "X Post Content Agent",
            description= f"""{
                agents_config['x_post_agent']['role']
                - agents_config['x_post_agent']['goal']
            }""",
            response_model = XPostList
        )
        self.facebook_content_Agent = Agent(
            model = f"{model_name}",
            name = "Facebook content agent",
            description= f"""{
                agents_config['facebook_post_agent']['role']
                - agents_config['facebook_post_agent']['goal']
            }""",
            response_model = FacebookPostList
        )
        self.linkedin_content_Agent = Agent(
            model = f"{model_name}",
            name = "Linkedin content agent",
            description = f"""{
                agents_config['linkedin_post_agent']['role']
                - agents_config['inkedin_post_agent']['goal']
            }""",
            response_model = LinkedinPostList
        )
        self.banner_content_Agent = Agent(
            model = f"{model_name}",
            name = "Banner content agent",
            description = f"""{
                agents_config['linkedin_post_agent']['role']
                - agents_config['inkedin_post_agent']['goal']
            }""",
            response_model = Banner
        )
        self.notification_content_Agent = Agent(
            model = f"{model_name}",
            name = "Notification content agent",
            description = f"""{
                agents_config['linkedin_post_agent']['role']
                - agents_config['inkedin_post_agent']['goal']
            }""",
            response_model = Notification
        )
        self.instagram_content_Agent = Agent(
            model = f"{model_name}",
            name = "Instagram content agent",
            description = f"""{
                agents_config['instagram_post_agent']['role']
                - agents_config['instagram_post_agent']['goal']
            }""",
            response_model= InstagramPostList
        )

    def __init_prompts(
            self,
            model_name: str,
            content_prompt: str,
            content_type: str 
    ):
        self.model_name = model_name
        self.content_prompt = content_prompt
        self.content_type = content_type

    # define the functions for each agent to execute the respective task
    def generate_content(self):
        try:
            if self.content_type == "blog":
                return self.generate_blog()
            elif self.content_type == "x_post":
                return self.generate_x_post()
            elif self.content_type == "facebook_post":
                return self.generate_facebook_post()
            elif self.content_type == "linkedin_post":
                return self.generate_linkedin_post()
            elif self.content_type == "instagram_post":
                return self.generate_instagram_post()
            elif self.content_type == "banner":
                return self.generate_banner_content()
            elif self.content_type == "notification":
                return self.generate_notification_content()
            else:
                raise ValueError(f"Unknown content_type: {self.content_type}")
        except Exception as err:
            print(f"Error in generating content for {self.content_type}: ", err)
            sys.exit(1)
        

    def generate_blog(self):
        try:
            blog_response: RunResponse = self.blog_content_Agent.run(self.content_prompt)
            return blog_response.content
        except Exception as err:
            errorHandling.log_and_store_error(f"Error in generating blog: {err}")
            sys.exit(1)

    def generate_x_post(self):
        try:
            x_post_response: RunResponse = self.x_content_Agent.run(self.content_prompt)
            return x_post_response.content
        except Exception as err:
            errorHandling.log_and_store_error(f"Error in generating x post: {err}")
            sys.exit(1)

    def generate_facebook_post(self):
        try:
            facebook_post_response: RunResponse = self.facebook_content_Agent.run(self.content_prompt)
            return facebook_post_response.content
        except Exception as err:
            errorHandling.log_and_store_error(f"Error in generating facebook post: {err}")
            sys.exit(1)

    def generate_linkedin_post(self):
        try:
            linkedin_post_response: RunResponse = self.linkedin_content_Agent.run(self.content_prompt)
            return linkedin_post_response.content
        except Exception as err:
            errorHandling.log_and_store_error(f"Error in generating linkedin post: {err}")
            sys.exit(1)

    def generate_instagram_post(self):
        try:
            instagram_post_response: RunResponse = self.instagram_content_Agent.run(self.content_prompt)
            return instagram_post_response.content
        except Exception as err:
            errorHandling.log_and_store_error(f"Error in generating instagram post: {err}")
            sys.exit(1)

    def generate_banner_content(self):
        try:
            banner_response: RunResponse = self.banner_content_Agent.run(self.content_prompt)
            return banner_response.content
        except Exception as err:
            errorHandling.log_and_store_error(f"Error in generating banner content: {err}")
            sys.exit(1)

    def generate_notification_content(self):
        try: 
            notification_response: RunResponse = self.notification_content_Agent.run(self.content_prompt)
            return notification_response.content
        except Exception as err:
            errorHandling.log_and_store_error(f"Error in generating notification content: {err}")
            sys.exit(1)
