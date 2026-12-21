# competitor_analyzer_agent.py
# This agent performs a comprehensive market analysis of competitors within a given domain.
# It gathers and structures all relevant information about the competition by searching across the market landscape.

import os
from dotenv import load_dotenv
from pydantic import BaseModel, Field
from agno.agent import Agent, RunResponse
from agno.models.openai import OpenAIChat
from agno.tools.googlesearch import GoogleSearchTools
from error_handling.error_handling import ErrorHandling

errorHandling = ErrorHandling()

class Competitor(BaseModel):
    number_of_competitors: int = Field(
        ..., description="Number of similar companies in the market."
    )
    competitor_names: list[str] = Field(
        ..., description="Names of similar companies in the market."
    )
    market_share_distribution: dict[str, float] = Field(
        ..., description="Market share percentage for each competitor. Keys are company names, values are percentages."
    )
    competitor_products: dict[str, list[str]] = Field(
        ..., description="List of products offered by each competitor. Keys are company names, values are lists of product names."
    )

class ListOfCompetitor(BaseModel):
    competition_list: list[Competitor]


class CompetitorAnalyzerAgent():

    def __init__(self, instructions: str, knowledge_stack):
        load_dotenv()

        self.competitor_analyzer_agent = Agent(
            model=OpenAIChat(
                api_key=os.getenv("OPENAI_API_KEY"),
                id = f""
            ),
            tools=[GoogleSearchTools()],
            instructions= f"""{
                instructions
                - "Perform Strengths, Weaknesses, Opportunities, and Threats (SWOT) analysis for each competitor. ",
                - "Assess the startup’s potential positioning relative to competitors."
            }""",
            add_datetime_to_instructions=True,
            markdown=True,
            debug_mode=False,
            response_model=ListOfCompetitor,
            knowledge=knowledge_stack,
        )

    def get_competition_analysis(self):
        """
            Given the instruction and knowledge stack to the agent. It need to perform the 
            competitior analysis and give back a report of it using the report agent.
        """

        try:
            competitor_analysis: RunResponse = self.competitor_analyzer_agent.run()
            if competitor_analysis is None:
                yield RunResponse(
                    content=" Competitor Analysis failed",
                )

            return competitor_analysis.content
        
        except Exception as err:
            errorHandling.log_and_store_error(err, " Error in getting competitor analysis")
            