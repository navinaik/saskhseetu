from django.test import TestCase
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient

from .models import Assessment


class ScoreApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_happy_path_scoring_creates_assessment(self):
        response = self.client.post(
            reverse("score"),
            {
                "land_area_acres": 6.5,
                "crop_type": "Wheat",
                "repayment_history_score": 85,
                "annual_income_band": "5-10L",
            },
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data["score"], 97)
        self.assertEqual(
            response.data["reason_codes"],
            ["good_repayment", "large_landholding", "mid_income_band"],
        )
        self.assertEqual(Assessment.objects.count(), 1)

    def test_validation_error_for_invalid_payload(self):
        response = self.client.post(
            reverse("score"),
            {
                "land_area_acres": 0,
                "crop_type": "",
                "repayment_history_score": 101,
                "annual_income_band": "20L+",
            },
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("land_area_acres", response.data)
        self.assertIn("crop_type", response.data)
        self.assertIn("repayment_history_score", response.data)
        self.assertIn("annual_income_band", response.data)

    def test_assessment_history_and_detail(self):
        create_response = self.client.post(
            reverse("score"),
            {
                "land_area_acres": 3,
                "crop_type": "Paddy",
                "repayment_history_score": 74,
                "annual_income_band": "2-5L",
            },
            format="json",
        )
        request_id = create_response.data["request_id"]

        list_response = self.client.get(reverse("assessment-list"))
        detail_response = self.client.get(
            reverse("assessment-detail", kwargs={"request_id": request_id})
        )

        self.assertEqual(list_response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(list_response.data), 1)
        self.assertEqual(detail_response.status_code, status.HTTP_200_OK)
        self.assertEqual(detail_response.data["request_id"], request_id)
