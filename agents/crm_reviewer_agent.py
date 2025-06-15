# The CRM Reviewer agent will bring the generated contents from both 
# the content agent and the creative agent. Content agent will give the 
# list of generated content the one asked for and the creatives corresponding
# to the content prompt given. 
# Once both are generated, it is collected in
# the reviewer and then sends to the manager agent which reviews both the 
# content and creatives based on the policies. If either of the content or
# creative are not as per policies, the corresponding one is send back to the 
# reviewer which then regenerates with the improved prompt.

