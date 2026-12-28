#!/usr/bin/env bash
set -o errexit

pip install -r requirements.txt
python manage.py collectstatic --no-input
python manage.py migrate --no-input
python manage.py shell -c "from django.core.management import call_command; from django.contrib.auth.models import User; from portal.models import School; (not School.objects.exists() and not User.objects.exists()) and (call_command('seed'), User.objects.filter(guardian__isnull=False, is_superuser=False, staff__isnull=True, is_active=True).update(is_active=False))"
