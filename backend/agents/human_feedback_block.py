class HumanFeedbackBlock:
    def __init__(self):
        pass

    def present_content(self, content, creatives):
        print("Generated Content:\n")
        print(content)
        print("\nCreatives:\n")
        print(creatives)
        print("\n")

    def get_yes_no(self, prompt):
        while True:
            answer = input(f"{prompt} (Yes/No): ").strip().lower()
            if answer in ['yes', 'no']:
                return answer == 'yes'
            print("Please answer with 'Yes' or 'No'.")

    def get_feedback(self, prompt):
        return input(f"{prompt}: ").strip()

    def review(self, content, creatives):
        self.present_content(content, creatives)

        content_okay = self.get_yes_no("Is the content okay?")
        creatives_okay = self.get_yes_no("Are the creatives okay?")

        result = []

        # Content feedback
        if content_okay:
            result.append((True, ""))
        else:
            feedback = self.get_feedback("Please give feedback for the content")
            result.append((False, feedback))

        # Creatives feedback
        if creatives_okay:
            result.append((True, ""))
        else:
            feedback = self.get_feedback("Please give feedback for the creatives")
            result.append((False, feedback))

        # Status
        status = "okay" if content_okay and creatives_okay else "need"
        return result, status

# Example usage:
# agent = HumanFeedbackAgent()
# feedback, status = agent.review("Sample content", "Sample creative")
# print(feedback, status)