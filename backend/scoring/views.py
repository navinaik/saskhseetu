import logging

from django.utils import timezone
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Assessment
from .scoring_logic import calculate_score
from .serializers import AssessmentSerializer, ScoreRequestSerializer


audit_logger = logging.getLogger("scoring.audit")


class ScoreView(APIView):
    def post(self, request):
        serializer = ScoreRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data

        result = calculate_score(
            land_area_acres=data["land_area_acres"],
            repayment_history_score=data["repayment_history_score"],
            annual_income_band=data["annual_income_band"],
        )
        timestamp = timezone.now()
        assessment = Assessment.objects.create(
            land_area_acres=data["land_area_acres"],
            crop_type=data["crop_type"],
            repayment_history_score=data["repayment_history_score"],
            annual_income_band=data["annual_income_band"],
            score=result.score,
            reason_codes=result.reason_codes,
            timestamp=timestamp,
        )

        payload = {
            "request_id": str(assessment.request_id),
            "score": result.score,
            "reason_codes": result.reason_codes,
            "timestamp": timestamp.isoformat(),
        }

        audit_logger.info(
            "loan_score_generated",
            extra={
                "event": "loan_score_generated",
                "payload": {
                    "request_id": payload["request_id"],
                    "timestamp": payload["timestamp"],
                    "land_area_acres": str(data["land_area_acres"]),
                    "crop_type": data["crop_type"],
                    "repayment_history_score": str(data["repayment_history_score"]),
                    "annual_income_band": data["annual_income_band"],
                    "score": result.score,
                    "reason_codes": result.reason_codes,
                },
            },
        )

        return Response(payload, status=status.HTTP_201_CREATED)


class AssessmentListView(APIView):
    def get(self, request):
        assessments = Assessment.objects.all()
        return Response(AssessmentSerializer(assessments, many=True).data)


class AssessmentDetailView(APIView):
    def get(self, request, request_id):
        try:
            assessment = Assessment.objects.get(request_id=request_id)
        except Assessment.DoesNotExist:
            return Response(
                {"detail": "Assessment not found."},
                status=status.HTTP_404_NOT_FOUND,
            )
        return Response(AssessmentSerializer(assessment).data)
