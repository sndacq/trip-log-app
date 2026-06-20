from django.db import models


class Route(models.Model):
    def __str__(self):
        return self.name

    name = models.CharField(max_length=255)
    distance = models.FloatField(null=True, blank=True)
    duration = models.FloatField(null=True, blank=True)
    geometry = models.JSONField()
    created_at = models.DateTimeField(auto_now_add=True)


class RouteStop(models.Model):
    def __str__(self):
        return f"{self.order} - {self.label}"

    route = models.ForeignKey(
        Route,
        related_name='stops',
        on_delete=models.CASCADE
    )
    order = models.PositiveIntegerField()
    label = models.CharField(max_length=255)
    longitude = models.FloatField()
    latitude = models.FloatField()