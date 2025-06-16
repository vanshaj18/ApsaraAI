from agents.content_agents.content_agent import ContentAgent

content_agent = ContentAgent(
    model_name="gpt-4o", 
    content_prompt=input("content prompt: "), 
    content_type = "blog"
)

content_agent.generate_content()
