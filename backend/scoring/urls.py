from django.urls import path

from .views import AssessmentDetailView, AssessmentListView, ScoreView


urlpatterns = [
    path("score/", ScoreView.as_view(), name="score"),
    path("assessments/", AssessmentListView.as_view(), name="assessment-list"),
    path(
        "assessments/<uuid:request_id>/",
        AssessmentDetailView.as_view(),
        name="assessment-detail",
    ),
]
