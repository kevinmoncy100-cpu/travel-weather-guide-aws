# TripForecast – AWS Deployment

## About the Project

TripForecast is a travel weather guide web application that helps users check weather conditions before planning a trip. Users can explore destinations and view travel-related information.

This repository contains the AWS-deployed version of the TripForecast project.

## Live Demo

**Website:** https://d2g0zth5z7228p.cloudfront.net

**Application Load Balancer:** http://travelwheatheralb-1144064597.ap-southeast-2.elb.amazonaws.com

*Note: The live links are available only while the AWS resources remain active.*

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- MySQL
- AWS

## AWS Services Used

- **Amazon EC2:** Hosts the backend application.
- **Amazon S3:** Stores frontend files and images.
- **Amazon RDS (MySQL):** Database storage.
- **Application Load Balancer:** Distributes incoming application traffic.
- **Amazon CloudFront:** Delivers static website content.
- **AWS Lambda:** Automatically resizes uploaded images.
- **Amazon SNS:** Notification service.
- **Amazon SQS:** Message queuing.
- **Amazon CloudWatch:** Monitoring and logging.
- **AWS WAF:** Web application protection.
- **AWS CloudFormation:** Infrastructure as Code for S3 bucket creation.
- **Amazon EBS:** Additional storage for EC2.

## Project Structure

```text
travel-weather-guide-aws/
│
├── backand/
│   ├── config/
│   ├── src/
│   ├── index.js
│   └── package.json
│
├── frontend/
│   ├── index.html
│   ├── style1.css
│   ├── home3style.css
│   └── JavaScript and image files
│
├── cloudformation/
│   └── s3-bucket.yaml
│
└── .gitignore
```

## CloudFormation

The `cloudformation/s3-bucket.yaml` template creates an Amazon S3 bucket with:

- Versioning enabled
- Public access blocked
- Server-side encryption enabled (SSE-S3)

The template was validated and deployed using the AWS CLI.

## Security

- Sensitive environment files are excluded from GitHub.
- S3 public access is blocked.
- RDS is configured for private access.
- AWS security groups control network access.

## Deployment Note

This project was deployed using AWS services as part of a cloud computing assignment. The source code is available here for learning and reference. Running it independently requires appropriate AWS resources and configuration.
