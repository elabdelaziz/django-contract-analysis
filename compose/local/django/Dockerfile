FROM python:3.13-slim

ENV PYTHONUNBUFFERED 1
ENV PYTHONDONTWRITEBYTECODE 1

WORKDIR /app

RUN apt-get update && apt-get install -y \
    build-essential \
    libpq-dev \
    gcc

COPY ./backend/requirements /app/requirements
RUN pip install -r requirements/local.txt

COPY ./backend /app
