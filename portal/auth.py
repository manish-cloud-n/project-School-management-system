from django.contrib.auth.backends import ModelBackend
from .core import role


class SchoolBackend(ModelBackend):
    """Allow Principal, Staff, and eligible Student logins only (Parent login disabled)."""

    def user_can_authenticate(self, user):
        if hasattr(user, "guardian") and not user.is_superuser and not hasattr(user, "staff"):
            return False
        return super().user_can_authenticate(user) and bool(role(user))

    def authenticate(self, request, username=None, password=None, **kwargs):
        if username and "@" in username:
            from .models import User

            if not User.objects.filter(username=username).exists():
                users = list(
                    User.objects.filter(
                        email__iexact=username.strip(), is_active=True
                    ).values_list("username", flat=True)[:2]
                )
                if len(users) == 1:
                    username = users[0]
        return super().authenticate(
            request, username=username, password=password, **kwargs
        )
