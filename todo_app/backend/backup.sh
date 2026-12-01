#!/usr/bin/env bash
set -e

echo "start of script"

if [ $DB_URL ]
then
  echo "db url exists"
  pg_dump -v $DB_URL > /usr/src/app/backup.sql

  ACCESS_TOKEN=$(gcloud auth application-default print-access-token)

  curl --fail-with-body -X POST \
    "https://storage.googleapis.com/upload/storage/v1/b/kuroniil-project-backup-bucket/o?uploadType=media&name=sql/backup.sql" \
    -H "Authorization: Bearer ${ACCESS_TOKEN}" \
    -H "Content-Type: application/sql" \
    --data-binary "@/usr/src/app/backup.sql"

fi