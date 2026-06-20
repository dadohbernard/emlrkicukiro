# API Documentation

## Overview

This API provides endpoints for user authentication, managing evangelical team members, Christian members, services, offerings, and attendance records.

Base URL: `http://localhost:5000/api`

## Authentication

- **POST /auth/register**: Register a new user.
- **POST /auth/login**: Login with username and password.

## Evangelical Team

- **POST /api/evangelical/register**: Register a new member of the evangelical team.
- **GET /api/evangelical**: Get a list of all evangelical team members.

## Christian

- **POST /api/christian/register**: Register a new Christian member.
- **GET /api/christian**: Get a list of all Christian members.

## Services

- **GET /api/services**: Get a list of all services.
- **POST /api/services/register**: Register a new service.

## Offerings

- **GET /api/offerings**: Get a list of all offerings.
- **POST /api/offerings/register**: Register a new offering.

## Attendance

- **GET /api/attendance**: Get a list of all attendance records.
- **POST /api/attendance/register**: Register a new attendance record.
