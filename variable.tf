variable "aws_region" {
  description = "The AWS region to deploy in"
  type        = string
  default     = "us-east-1"
}

variable "bucket_name" {
  description = "The globally unique name of the S3 bucket"
  type        = string
}

variable "origin_id" {
  description = "The unique identifier for the CloudFront origin"
  type        = string
  default     = "my-s3-origin-1106"
}

variable "environment" {
  description = "The environment tag (e.g., production, dev)"
  type        = string
  default     = "production"
}