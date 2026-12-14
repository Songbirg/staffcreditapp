@echo off
echo Opening migrations folder...
explorer "%~dp0supabase\migrations"
echo.
echo The migrations folder is now open!
echo.
echo Next steps:
echo 1. Open each .sql file (there are 8 files)
echo 2. Copy the content of each file
echo 3. Paste into Supabase SQL Editor: https://supabase.com/dashboard/project/uvxwbptgsisjqqxsjqab/sql
echo 4. Click Run for each migration
echo.
echo See RUN_MIGRATIONS_NOW.md for detailed instructions!
echo.
pause
