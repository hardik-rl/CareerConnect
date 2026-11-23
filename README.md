
<!-- DB Start Cmd -->
cd/backend
npx prisma studio


Job Seeker: Can use Find Jobs to search for new job opportunities, Companies to learn about companies, and Career Advice to get career guidance.

Employer: The main responsibilities are posting jobs, managing applications, and finding candidates. Therefore, these three menu items are not necessary for employers.

Public: Can access all three pages without logging in.



CareerConnect – Complete End-to-End Testing Checklist

We will test the project step by step, starting with Employer registration and ending with Admin functionality.

1. Public User Flow
1. Open the website without logging in.
2. Check the Home page.
3. Open Find Jobs.
4. Verify that all active/published jobs are displayed.
5. Search jobs by title or keyword.
6. Apply filters such as location, job type, and experience.
7. Open a job's details page.
8. Check the company information and job description.
9. Click Apply Now.
10. Verify that the user is redirected to the Login page.
11. Open Companies and check company listings.
12. Open Career Advice and verify its content.
13. Verify that the Public Navbar displays:
    - Find Jobs
    - Companies
    - Career Advice
2. Job Seeker Flow
1. Register as a Job Seeker.
2. Log in as a Job Seeker.
3. Verify that the Job Seeker Dashboard opens.
4. Check the Navbar:
   - Find Jobs
   - Companies
   - Career Advice
5. Open Find Jobs.
6. Verify that the same active/published jobs are displayed as on the Public website.
7. Open a job's details.
8. Click Apply Now.
9. Verify that the application is submitted successfully.
10. Refresh the page and verify that Already Applied is displayed instead of Apply Now.
11. Try applying for the same job again and verify that duplicate applications are prevented.
12. Open My Applications.
13. Verify that the submitted application appears.
14. Open application details.
15. Verify that the application status is displayed correctly.
16. Verify that the Job Seeker cannot change the application status.
17. Open and update the Job Seeker Profile.
18. Verify that profile changes are saved.
3. Employer Flow
1. Register as an Employer.
2. Log in as an Employer.
3. Verify that the Employer Dashboard opens.
4. Verify that the Navbar does not display:
   - Find Jobs
   - Companies
   - Career Advice
5. Open Company Profile.
6. Create or update the company profile.
7. Open My Jobs.
8. Click Create Job.
9. Enter job details:
   - Job Title
   - Description
   - Requirements
   - Location
   - Salary
   - Job Type
   - Experience Level
10. Submit the job.
11. Verify that the job is created successfully.
12. Verify that the new job appears in My Jobs.
13. Check job details and edit functionality.
14. Test job activation/deactivation if available.
15. Open Applications.
16. Verify that applications submitted by Job Seekers are displayed.
17. Open an application.
18. Change the application status.
19. Verify that the status is updated successfully.
20. Verify that Employer can manage only its own jobs and applications.
4. Public and Job Seeker Job Visibility
1. Create a job using an Employer account.
2. Verify that an active/published job appears on the Public Job List.
3. Log in as a Job Seeker.
4. Verify that the same job appears on the Job List.
5. Deactivate the job from the Employer account.
6. Verify that the inactive job is hidden from Public and Job Seeker.
7. Verify that draft and deleted jobs are also hidden.
5. Admin Flow
1. Log in using an Admin account.
2. Verify that the Admin Dashboard opens.
3. Verify that the Admin Navbar and Sidebar work correctly.
4. Check Dashboard statistics.
5. Open Users.
6. Verify user listing, search, filters, and status.
7. Open Companies.
8. Verify company listing and management actions.
9. Open Jobs.
10. Verify job listing and management actions.
11. Open Applications.
12. Verify application listing and details.
13. Open Reports.
14. Verify report information and actions.
15. Open Settings.
16. Open Admin Profile.
17. Verify that Admin cannot access Job Seeker or Employer-only functionality.
18. Verify that Admin Navbar does not display Find Jobs, Companies, and Career Advice.
6. Authentication and Security Testing
1. Test login with valid credentials.
2. Test login with invalid credentials.
3. Test registration with valid details.
4. Test registration with duplicate email.
5. Test logout.
6. Refresh the page after login and verify that the session remains active.
7. Try opening protected pages without logging in.
8. Verify that unauthorized users are redirected to Login.
9. Verify that Job Seeker cannot access Employer APIs.
10. Verify that Employer cannot access Admin APIs.
11. Verify that Public users cannot create jobs.
12. Verify that only Employers can create jobs.
13. Verify that only Employers can change application status.




Testing order
Priority Module	Status

1	Public Flow	Pending
2	Job Seeker Flow	Pending
3	Employer Flow	Pending
4	Job Visibility	Pending
5	Admin Flow	UI integrated; testing pending
6	Authentication & Security	Pending