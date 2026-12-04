demo guidelines - please take note:&#x20;

WST2 – LESSON 7

STUDENT-LED PRESENTATION AND DEMONSTRATION GUIDELINES

APPLICATION MONITORING, DELIVERY SECURITY, AND RECOVERY

**Activity Type:** Group Presentation and Technical Demonstration

**Total Points:** 20 points

I. PRESENTATION OBJECTIVE

Your group will facilitate a class discussion about Application Monitoring, Delivery Security, and Recovery.

Your responsibility is to explain how development and operations teams maintain the reliability, security, and availability of web applications after deployment.

This is not simply a reporting activity. You must demonstrate how monitoring works, how security problems are identified, and how teams respond to application incidents.

**IMPORTANT: Presentation slides alone are NOT sufficient. Every group must include a practical demonstration.**

II. ASSIGNED PRESENTATION TOPICS

TOPIC 1 – Introduction to Application Monitoring

Discuss the following:

- What is application monitoring?
- Why should applications be monitored after deployment?
- Difference between logs, metrics, and traces.
- Important application performance indicators:
- Availability or uptime
- Response time
- Error rate
- Throughput
- Resource usage
- How monitoring helps identify application problems.
- Benefits of continuous application monitoring.

**REQUIRED DEMONSTRATION:**

Present a monitoring scenario involving the QuickServe Online Ordering System.

Assume that customers are reporting that the website is slow and sometimes unavailable.

Show a sample monitoring dashboard containing:

- Application availability.
- Average response time.
- Error rate.
- Server resource usage.

Explain what each indicator tells the operations team.

Your demonstration must include:

- An example of normal application performance.
- An example of abnormal application performance.
- Identification of at least two indicators that suggest a problem.
- Explanation of what the operations team should investigate.

You may use screenshots of monitoring dashboards, sample data, diagrams, or a simulated dashboard.

TOPIC 2 – Monitoring Tools, Alerts, and Incident Detection

Discuss the following:

- What are application monitoring tools?
- UptimeRobot.
- Prometheus.
- Grafana.
- Difference between monitoring and alerting.
- How alerts help operations teams identify problems.
- What is an incident?
- How monitoring tools support incident detection.

**REQUIRED DEMONSTRATION:**

Show how an application monitoring tool can help detect an application problem.

Choose at least one monitoring tool to discuss and demonstrate.

Your demonstration should include:

- The purpose of the selected tool.
- What application information it monitors.
- An example of a monitoring dashboard or status report.
- An example of an alert generated when a problem occurs.
- What the operations team should do after receiving the alert.

You may use an actual tool, screenshots, a recorded demonstration, or a simulated monitoring scenario.

TOPIC 3 – Common Web Application Security Risks

Discuss the following:

- What is web application security?
- SQL Injection.
- Cross-Site Scripting (XSS).
- Broken Authentication and Access Control.
- Denial-of-Service (DoS) attacks.
- Common causes of application security vulnerabilities.
- Why security testing is important before and after deployment.

**REQUIRED DEMONSTRATION:**

Present realistic examples of common web application security risks.

Use QuickServe as your example.

Show at least three situations:

**Example 1 – SQL Injection**

Explain how improperly handled user input can affect database queries.

**Example 2 – Cross-Site Scripting (XSS)**

Show how unsafe user-submitted content could execute a malicious script in another user's browser.

**Example 3 – Broken Authentication or Access Control**

Present a situation where an unauthorized user attempts to access another user's account or restricted information.

For each example:

- Explain how the vulnerability occurs.
- Identify the possible impact on the application.
- Recommend a preventive security measure.

Your demonstration must be educational and use harmless sample inputs or simulated scenarios. Do not attack real websites or systems.

TOPIC 4 – Secure Application Delivery, Backup, and Recovery

Discuss the following:

- What is secure application delivery?
- What is DevSecOps?
- Why should security be included throughout the software delivery process?
- Importance of managing passwords, API keys, and credentials securely.
- Dependency and container image security.
- Purpose of application backups.
- Difference between Recovery Time Objective (RTO) and Recovery Point Objective (RPO).
- Importance of backup testing and recovery planning.

**REQUIRED DEMONSTRATION:**

Present a scenario where QuickServe experiences a security or operational incident.

Demonstrate or simulate how the development and operations team should respond.

Your presentation must include:

**A. Secure Configuration**

Show an example of a configuration containing sensitive credentials.

Explain why passwords and API keys should not be stored directly in public source code and how environment variables or secret management can help protect them.

**B. Backup Strategy**

Show a sample backup plan for the application's database.

Include:

- What data should be backed up.
- How frequently backups should be performed.
- Where backups should be stored.
- How backup restoration should be tested.

**C. Recovery Planning**

Present a sample RTO and RPO for QuickServe.

Explain what each target means and how the team would respond after a database failure.

TOPIC 5 – Practical Application: Monitoring and Responding to an Application Incident

Discuss how a DevOps team monitors and responds to problems in a deployed web application.

Use the following scenario:

**QuickServe Online Ordering System Incident**

One morning, the operations team receives reports that:

- Customers cannot complete their orders.
- The website is responding slowly.
- The monitoring dashboard shows an increase in application errors.
- Several suspicious login attempts have been detected.
- The latest database backup was completed several hours before the incident.

**REQUIRED DEMONSTRATION:**

Present a simulated incident response process.

Your demonstration must include:

- **Incident Detection** – How the team discovers the problem through monitoring alerts and reports.
- **Investigation** – How the team examines logs, metrics, and other available information.
- **Containment** – How the team prevents the problem from causing further damage.
- **Recovery** – How the team restores affected services or data.
- **Verification** – How the team confirms that the application is working again.
- **Post-Incident Review** – How the team documents the incident and identifies improvements.

Also identify at least two preventive measures that could reduce the possibility of similar incidents happening again.

You may use a flowchart, screenshots, sample monitoring reports, a recorded demonstration, or a simulated incident scenario.

III. REQUIRED PRESENTATION OUTPUTS

Every group must prepare the following:

1\. Presentation Slides

Your slides must contain:

- Introduction to the assigned topic.
- Important technical concepts.
- Relevant examples.
- Monitoring dashboards, security illustrations, or recovery diagrams.
- Screenshots or sample reports where appropriate.
- Summary of key points.

Keep your slides organized, readable, and easy to understand.

2\. Practical Demonstration

Show how the assigned monitoring, security, or recovery concept works.

You may use:

- Actual monitoring tools, if available.
- Sample monitoring dashboards.
- Prepared application logs and metrics.
- Simulated security scenarios.
- Sample configuration files.
- Backup and recovery workflow diagrams.
- Screenshots of actual tool outputs.
- Recorded screen demonstrations.
- Simulated incident response workflows.

Do not simply place screenshots on your slides without explaining what is happening.

You must explain:

- What problem or condition is being observed.
- How the team identifies the problem.
- What action should be taken.
- What result is expected after the response.

3\. Knowledge Check Questions

Prepare three questions based on your presentation.

Requirements:

- Questions must test understanding of the topic.
- Provide the correct answers.
- Ask the class these questions after your discussion.

4\. Class Activity

Prepare one short activity that allows your classmates to apply what they have learned.

Possible activities include:

- Interpreting a sample monitoring dashboard.
- Identifying unusual application performance indicators.
- Matching security risks with appropriate preventive measures.
- Identifying weaknesses in a sample configuration.
- Calculating or interpreting RTO and RPO.
- Arranging incident response steps.
- Analyzing a database failure scenario.

The activity should be simple, relevant, and achievable within the allotted class time.

IV. PRESENTATION PREPARATION REQUIREMENTS

Before your scheduled presentation, your group must prepare and submit:

- Final presentation slides.
- Demonstration outline explaining what you will show.
- Supporting screenshots, sample configurations, monitoring reports, or recorded demonstration, if applicable.
- Three knowledge-check questions with answers.
- One class activity with instructions.

Submit your materials at least one day before your scheduled presentation so they can be reviewed.

V. PRESENTATION GUIDELINES

- Every group member must participate.
- Assign clear responsibilities to each member.
- Explain concepts using your own understanding.
- Do not simply read definitions from your slides.
- Demonstrate the actual process or use a realistic simulation.
- Explain the purpose of the monitoring tools and security practices you present.
- Relate your discussion to actual web application operations.
- Be prepared to answer questions from your classmates and instructor.

VI. IMPORTANT TECHNICAL AND SAFETY REMINDERS

- You are not required to monitor a real production application.
- You are not required to purchase monitoring tools or services.
- You are not required to perform actual security attacks.
- Do not attempt to attack real websites or access systems without authorization.
- You are not required to perform actual database recovery operations.
- You may use sample logs, screenshots, simulated dashboards, and recorded demonstrations.
- If your computer cannot run the required tools, use prepared examples or simulated workflows.
- Your demonstration must still explain the actual technical process accurately.

If you show a monitoring dashboard, explain what its indicators mean. If you present a security vulnerability, explain how it occurs and how to prevent it. If you discuss recovery, explain how the team restores the application and verifies that it is working again.

VII. SCORING RUBRIC



Assessment Criteria

Points

Technical accuracy and explanation

5

Presentation slides and organization

2

Practical demonstration

7

Knowledge-check questions and class activity

3

Group participation and presentation delivery

3

**TOTAL**

**20**

VIII. FINAL REMINDER

Deploying an application is not the end of the software delivery process.

Once an application is available to users, the development and operations team must continuously monitor its performance, protect it from security threats, detect incidents, and ensure that services and data can be recovered when problems occur.

Your goal is to demonstrate how a DevOps team keeps a deployed web application reliable, secure, and available.

**Remember the presentation standard:**

**EXPLAIN → DEMONSTRATE → APPLY → ASSESS**

Come prepared, understand your assigned topic, and make sure your classmates learn how application monitoring, security, and recovery work in actual software operations.