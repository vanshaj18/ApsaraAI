import sys
from agno.agent import Agent, RunResponse
from dotenv import load_dotenv
from agents.content_agents.content_classes import FacebookPostList, InstagramPostList, LinkedinPostList, XPostList, Banner, blogList, Notification
from content_agent_prompts import agents_config, tasks_config

class ContentAgent():
    """
        A class executing the content agent
    """

    def __inti__(self):
        load_dotenv()

        self.blog_content_Agent = Agent(
            model = "",
            name="Blog Content Agent",
            description = f""" {
                agents_config['blog_generator_agent']['role'] 
                - {agents_config['blog_generator_agent']['goal']}
            }""",
            response_model = blogList
        )

        self.x_content_Agent = Agent(
            model = "",
            name = "X Post Content Agent",
            description= f"""{
                agents_config['x_post_agent']['role']
                - agents_config['x_post_agent']['goal']
            }""",
            response_model = XPostList
        )
        self.facebook_content_Agent = Agent(
            model = "",
            name = "Facebook content agent",
            description= f"""{
                agents_config['facebook_post_agent']['role']
                - agents_config['facebook_post_agent']['goal']
            }""",
            response_model = FacebookPostList
        )
        self.linkedin_content_Agent = Agent(
            model = "",
            name = "Linkedin content agent",
            description = f"""{
                agents_config['linkedin_post_agent']['role']
                - agents_config['inkedin_post_agent']['goal']
            }""",
            response_model = LinkedinPostList
        )
        self.banner_content_Agent = Agent(
            model = "",
            name = "Banner content agent",
            description = f"""{
                agents_config['linkedin_post_agent']['role']
                - agents_config['inkedin_post_agent']['goal']
            }""",
            response_model = Banner
        )
        self.notification_content_Agent = Agent(
            model = "",
            name = "Notification content agent",
            description = f"""{
                agents_config['linkedin_post_agent']['role']
                - agents_config['inkedin_post_agent']['goal']
            }""",
            response_model = Notification
        )
        self.instagram_content_Agent = Agent(
            model = "",
            name = "Instagram content agent",
            description = f"""{
                agents_config['instagram_post_agent']['role']
                - agents_config['instagram_post_agent']['goal']
            }""",
            response_model= InstagramPostList
        )


    # define the functions for each agent to execute the respective task
    def generate_blog(self, blog_prompt: str):
        try:
            blog_response: RunResponse = self.blog_content_Agent.run(blog_prompt)
            return blog_response.content
        
        except Exception as err:
            print(f"Error in generating blog: ", err)
            sys.exit(1)


    def generate_x_post(self, x_post_prompt: str):
        try:
            x_post_response: RunResponse = self.x_content_Agent.run(x_post_prompt)
            return x_post_response.content
        
        except Exception as err:
            print(f"Error in generating x post: ", err)
            sys.exit(1)

    def generate_facebook_post(self, facebook_post_prompt: str):
        try:
            facebook_post_response: RunResponse = self.facebook_content_Agent.run(facebook_post_prompt)
            return facebook_post_response.content
        
        except Exception as err:
            print(f"Error in generating facebook post: ", err)
            sys.exit(1)

    def generate_linkedin_post(self, linkedin_post_prompt: str):
        try:
            linkedin_post_response: RunResponse = self.linkedin_content_Agent.run(linkedin_post_prompt)
            return linkedin_post_response.content
        
        except Exception as err:
            print(f"Error in generating linkedin post: ", err)
            sys.exit(1)

    def generate_instagram_post(self, instagram_post_prompt: str):
        try:
            instagram_post_response: RunResponse = self.instagram_content_Agent.run(instagram_post_prompt)
            return instagram_post_response.content
        
        except Exception as err:
            print(f"Error in generating instagram post: ", err)
            sys.exit(1)

    def generate_banner_content(self, banner_prompt: str):
        try:
            banner_response: RunResponse = self.banner_content_Agent.run(banner_prompt)
            return banner_response.content
        
        except Exception as err:
            print(f"Error in generating banner content: ", err)
            sys.exit(1)

    def generate_notification_content(self, notification_prompt: str):
        try: 
            notification_response: RunResponse = self.notification_content_Agent.run(notification_prompt)
            return notification_response.content
        except Exception as err:
            print(f" Error in generating notification content: ", err)
            sys.exit(1)