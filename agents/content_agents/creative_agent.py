# the creatives agent will act similar to a designer, designing 
# creatives based on the input from the prompt and text from the content agent
# The creatives must only use the content given by the content agent 
# and should not add anything on its own. 
import base64
import os
from dotenv import load_dotenv
from openai import OpenAI
from content_agent_prompts import design_guidelines

class CreativeAgent():
    """
        A class executing the creative tasks given the prompt and content
    """

    def __init__(self, prompt: str):
        load_dotenv()
        # initialize the openAI client
        client = OpenAI(api_key=os.getenv("OPEN_AI_KEY"))
        #initialise the agent and pass the client
        self.generate_creatives_given_prompt(client, prompt)

    def generate_creatives_given_prompt(client, prompt: str):
        try:
            creative_response = client.images.generate(
            model="gpt-4.1-mini",
            tools=[{"type": "image_generation"}],
            prompt=f"""{prompt} 
                - {design_guidelines}
            """
            )

            image_base64 = creative_response.data[0].b64_json
            image_bytes = base64.b64decode(image_base64)
            
            dir = "generated_creatives/"
            file_path = os.path.join(dir, "creative.png")

            with open(file_path, "wb") as f:
                f.write(image_bytes)

            return file_path

        except Exception as e:
            return f"Error generating creative: {e}"
