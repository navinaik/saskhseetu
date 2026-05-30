from rest_framework import serializers

from .models import Assessment
from .scoring_logic import INCOME_BANDS


class ScoreRequestSerializer(serializers.Serializer):
    land_area_acres = serializers.DecimalField(max_digits=10, decimal_places=2)
    crop_type = serializers.CharField(max_length=120, trim_whitespace=True)
    repayment_history_score = serializers.DecimalField(max_digits=5, decimal_places=2)
    annual_income_band = serializers.ChoiceField(choices=INCOME_BANDS)

    def validate_land_area_acres(self, value):
        if value <= 0:
            raise serializers.ValidationError("Land area must be greater than 0.")
        return value

    def validate_crop_type(self, value):
        if not value.strip():
            raise serializers.ValidationError("Crop type must be a non-empty string.")
        return value.strip()

    def validate_repayment_history_score(self, value):
        if value < 0 or value > 100:
            raise serializers.ValidationError(
                "Repayment history score must be between 0 and 100."
            )
        return value


class AssessmentSerializer(serializers.ModelSerializer):
    request_id = serializers.UUIDField(format="hex_verbose", read_only=True)

    class Meta:
        model = Assessment
        fields = [
            "request_id",
            "land_area_acres",
            "crop_type",
            "repayment_history_score",
            "annual_income_band",
            "score",
            "reason_codes",
            "timestamp",
            "created_at",
        ]
        read_only_fields = fields
