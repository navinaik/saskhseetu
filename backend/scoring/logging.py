import json
import logging


class JsonFormatter(logging.Formatter):
    """Small JSON formatter for readable structured audit logs."""

    def format(self, record):
        payload = {
            "level": record.levelname,
            "logger": record.name,
            "message": record.getMessage(),
            "timestamp": self.formatTime(record, self.datefmt),
        }
        if hasattr(record, "event"):
            payload["event"] = record.event
        if hasattr(record, "payload"):
            payload.update(record.payload)
        return json.dumps(payload, default=str)
