FROM python:3.13-slim

ENV PYTHONUNBUFFERED 1
ENV PYTHONDONTWRITEBYTECODE 1

WORKDIR /app

RUN apt-get update 
  && apt-get install -y build-essential libpq-dev gcc 
  && apt-get clean 
  && rm -rf /var/lib/apt/lists/*

COPY ./backend/requirements /app/requirements
RUN pip install --no-cache-dir -r requirements/production.txt

COPY ./backend /app

CMD ["celery", "-A", "config.celery_app", "worker", "-l", "info", "--concurrency", "4"]