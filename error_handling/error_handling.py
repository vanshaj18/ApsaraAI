import json
import logging
from datetime import datetime
from typing import Any, Dict, Optional

class ErrorHandling:
    def __init__(self, log_file: str = "errors.log", json_file: str = "errors.json"):
        self.log_file = log_file
        self.json_file = json_file
        logging.basicConfig(
            filename=self.log_file,
            level=logging.ERROR,
            format='%(asctime)s %(levelname)s: %(message)s'
        )
        # Initialize the JSON file if it doesn't exist
        try:
            with open(self.json_file, 'x') as f:
                json.dump([], f)
        except FileExistsError:
            pass

    def log_and_store_error(
        self,
        error: Exception,
        context: Optional[Dict[str, Any]] = None
    ) -> None:
        error_info = {
            "timestamp": datetime.utcnow().isoformat(),
            "error_type": type(error).__name__,
            "error_message": str(error),
            "context": context or {}
        }
        # Log the error
        logging.error(f"{error_info['error_type']}: {error_info['error_message']} | Context: {error_info['context']}")
        # Store the error in JSON file
        self._append_error_to_json(error_info)

    def _append_error_to_json(self, error_info: Dict[str, Any]) -> None:
        try:
            with open(self.json_file, 'r+') as f:
                errors = json.load(f)
                errors.append(error_info)
                f.seek(0)
                json.dump(errors, f, indent=2)
                f.truncate()
        except Exception as e:
            logging.error(f"Failed to write error to JSON: {e}")

    def get_all_errors(self) -> list:
        try:
            with open(self.json_file, 'r') as f:
                return json.load(f)
        except Exception as e:
            logging.error(f"Failed to read errors from JSON: {e}")
            return []

# Example usage:
# agent = ErrorHandlingAgent()
# try:
#     1 / 0
# except Exception as e:
#     agent.log_and_store_error(e, context={"operation": "division"})