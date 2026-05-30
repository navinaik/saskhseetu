import uuid

from django.db import models


class Assessment(models.Model):
    request_id = models.UUIDField(default=uuid.uuid4, unique=True, editable=False)
    land_area_acres = models.DecimalField(max_digits=10, decimal_places=2)
    crop_type = models.CharField(max_length=120)
    repayment_history_score = models.DecimalField(max_digits=5, decimal_places=2)
    annual_income_band = models.CharField(max_length=12)
    score = models.PositiveSmallIntegerField()
    reason_codes = models.JSONField(default=list)
    timestamp = models.DateTimeField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.request_id} - {self.score}"
