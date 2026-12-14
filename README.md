# OrangeHRM JMeter Performance Testing
 
A JMeter performance testing project built during my internship in the **NTI Hire Ready** software testing program. It is one complete, realistic script built from an empty test plan against the OrangeHRM demo.
 
> **Test environment:** the OrangeHRM demo is a shared public practice system. Never run more than 3 users against it, and delete every employee the script adds. Run larger tests only in an environment you own or are authorized to test.
 
## About the Project
 
- **Program:** NTI Hire Ready, software testing internship
- **Tool:** Apache JMeter
- **System under test:** https://opensource-demo.orangehrmlive.com
- **Goal:** build a script that follows the real HR journey, reads its data from a CSV file, checks every response, and passes server-generated values between requests.
 
## Journey Covered
 
1. **Login page** - open the login page and read the CSRF token.
2. **Login** - submit the credentials and the token.
3. **Search employees** - search PIM with a word from the CSV file.
4. **Add employee** - create an employee with data from the CSV file.
5. **View employee** - open the new employee's personal details.
6. **Delete employee** - remove the employee that was just added.
7. **Logout** - end the session.
 
Steps 4 to 6 run in only 50% of the iterations (Throughput Controller).
 
## Skills Practised
 
- Browser DevTools: requests, status codes, redirects and cookies
- JMeter basics: Thread Group, HTTP Request Defaults, listeners and metrics
- Recording a journey with the HTTP(S) Test Script Recorder and certificate
- Cleaning a recording, Cookie Manager and Header Manager
- Transaction Controllers, timers, Response and Duration Assertions
- CSV data, variables, functions, Throughput Controller and a hand-built REST call
- Correlation with Regular Expression, JSON and Boundary Extractors, and the Debug Sampler
 
## What the Test Plan Includes
 
- HTTP Request Defaults, one Header Manager and one Cookie Manager
- User Defined Variables for host, username and password
- CSV Data Set Config for first name, last name and search word
- One Transaction Controller per step (T01 to T07)
- Uniform Random Timers for think time (2 to 5 seconds)
- Response Assertions on every request, and a Duration Assertion (3000 ms) on Add employee
- Correlation: Regular Expression Extractor for `_token`, JSON Extractor for `empNumber`, plus a Boundary Extractor and a second Regular Expression Extractor
- Summary Report, Aggregate Report and Assertion Results listeners
- A disabled Debug Sampler and a disabled View Results Tree
- An HTTP(S) Test Script Recorder (port 8888)
 
Default load: 3 users, 6 s ramp-up, 4 loops.
 
## Repository Contents
 
| File | Description |
| --- | --- |
| `review-lab.jmx` | JMeter test plan and Thread Group |
| `employees.csv` | Fictional employees: first name, last name, search word (no header line) |
 
## Requirements
 
- Apache JMeter
- Java 8 or newer
- Internet access to the OrangeHRM demo
 
## Running the Test Plan
 
Keep `employees.csv` in the same folder as `review-lab.jmx`. In JMeter, the **Filename** of **CSV Data Set Config** must be `employees.csv`. Then run:
 
```
jmeter -n -t review-lab.jmx -l run.jtl -e -o run-report
```
 
This runs the test, writes sample results to `run.jtl` and generates an HTML dashboard in `run-report`. Use a new or empty report folder for each run.
 
To check the script first, open it in the JMeter GUI, set 1 user with 2 loops, enable View Results Tree and the Debug Sampler (Ctrl+T), and run it. The Throughput Controller skips Add, View and Delete when there is only one iteration.
 
## Test Data
 
Use fictional names only. The demo login (Admin / admin123) is published on the demo's own login page.
 
## Target
 
Every transaction: 90% Line of 3000 ms or less and Error % below 1%, with 3 concurrent users and 4 iterations.
 
## Author
 
Kareem Gomaa Abady - [GitHub](https://github.com/kareem167)
 
