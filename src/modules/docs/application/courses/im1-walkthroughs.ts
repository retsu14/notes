// In lesson order, beginning with the first Laravel controller.
export const im1Walkthroughs = [
  `## Follow one click from start to finish

Write /students/9?section=A in the address bar of your running class site. Pressing Enter sends a GET request, the browser’s way of asking to read something. Laravel compares the path /students/9 with the pattern in routes/web.php. The braces mark a space for a value. The question mark starts a separate list of options, so the value passed to show is the string '9'.

Read the method like ordinary PHP. The array pairs a key with a name. PHP can look up the integer key 9 using the numeric string '9'. The isset check succeeds because a name exists there. Laravel now receives the view name students.show and a small array. The dot in the view name means “look inside the students folder.” The key name in the array becomes $name inside the template.

Expect to see Lino. Changing section=A to section=B leaves the result unchanged because the method never reads section. If the error says “View [students.show] not found,” the lookup already succeeded. Check the folder, filename and extension before changing the route.`,
  `## Build the page on paper

Draw a rectangle for the browser window. Above it, write Class records on a tab. Put Mika inside the rectangle as a large heading and View Lino underneath as a link. Which parts change when you click the link?

The title belongs to the layout. The heading and link come from the student template. Blade is Laravel’s template language. It evaluates the expressions inside double braces while the server builds the response. The layout receives the rendered contents of the component through $slot.

Open the browser’s page source and find the heading. You should see this fragment.

\`\`\`html
<h1>Mika</h1>
\`\`\`

The browser already has the finished heading. Clicking the link starts a fresh request for student 9. Its heading should read Lino while the tab title stays the same. The link still says View Lino because its text is fixed in the template. If both headings say Mika, check for a hard-coded name inside the heading. If neither page has a tab title, check whether both templates use x-layout.`,
  `## Reconstruct a class list with paper slips

Make two student slips, 7 for Mika and 9 for Lino. Make one course slip, 4 for Information Management. Now write two enrollment slips.

\`\`\`text
student_id   course_id   term     grade
7            4           2026-A   88
9            4           2026-A   91
\`\`\`

Read the first slip from left to right. Find student 7, then course 4. You can now say that Mika earned 88 in Information Management in term 2026-A. Repeat for Lino. Both enrollment slips use the same course slip, so they can share a course title while keeping different grades.

Try moving 88 onto the student slip. Where would Mika’s second grade go if she took another course? Try putting 88 on the course slip instead. Which grade would Lino see? The grade belongs to a particular enrollment because you need the student, course and term together to identify the result.

If your diagram lets a grade point to an unknown student, draw the missing foreign key from enrollment.student_id to student.id. It expresses which student IDs are valid references.`,
  `## Read the difference between the table and its contents

Think of a migration as instructions for drawing a blank register. A seeder fills in example rows. After creating the table, open the class database viewer. An empty students table with the correct columns is a successful first result.

For a fresh classroom table, put these statements inside DatabaseSeeder’s run method. Use them once before adding the teacher relationship in a later exercise.

\`\`\`php
foreach (['0017' => 'Mika', '0018' => 'Lino'] as $number => $name) {
    $student = new \\App\\Models\\Student();
    $student->student_no = $number;
    $student->name = $name;
    $student->save();
}
\`\`\`

Run php artisan db:seed on the disposable class database. Each pass creates a separate object. The arrow assigns a value to a property on that object. Calling save writes a row. Expect two names and two distinct generated IDs. The school number 0017 and the database ID serve different purposes.

A second run tries to insert the same school numbers again. If the database reports a duplicate, inspect the existing rows before assuming that the migration failed.`,
  `## Calculate a join by hand

Start with these small tables. The short names s and e in the query let us specify which table owns each column. A row’s id and its printed student number can have different values.

\`\`\`text
students
id   student_no   name
7    0017         Mika
9    0018         Lino

enrollments
student_id   course_id   term
7            4           2026-A
7            4           2025-B
9            5           2026-A
\`\`\`

Match each enrollment to the student whose id equals student_id. You can draw three lines, two ending at Mika. Cross out the older enrollment because its term differs. Cross out Lino’s enrollment because the course differs. Read just the two columns named in SELECT. Your result is one row containing 0017 and Mika.

Now cover the term condition. Mika appears twice because two enrollments survive. Adding DISTINCT would hide the duplicate name, but it would still leave the question of which term you wanted unanswered. When a report returns unexpected duplicates, temporarily include the course and term columns to see what made each match possible.`,
  `## Evaluate the policy like a PHP expression

Suppose Mika’s teacher_id is the integer 12. Teacher Ana has user ID 12 and teacher Ben has user ID 20. On paper, replace $user and $student with the values for Ana’s request.

\`\`\`php
$roleMatches = 'teacher' === 'teacher';
$assigned = 12 === 12;
$allowed = $roleMatches && $assigned;
\`\`\`

Each comparison gives a Boolean, either true or false. The double ampersand means both sides must be true. Ana passes both tests. When Ben signs in, the second comparison becomes 12 === 20. His password can be correct and his update can still be denied.

A method sitting in a policy class needs a caller. In the update action, use Gate::authorize('update', $student) before changing the model. Laravel supplies the signed-in user when it evaluates the policy.

If Ana unexpectedly gets a denial, inspect the types in a local test. PHP’s strict comparison treats the string '12' and integer 12 as different. For integer keys, check the model’s integer casts and fixture data before changing the rule.`,
  `## Trace a correction to a misspelled name

CRUD stands for create, read, update and delete. It describes what happens to stored data. A browser may need several screens for one of these operations.

Imagine a list showing “Mkia” for student 7. Open the browser’s Network panel, which lists the requests a page makes. Click Edit. The first request asks for a form. Laravel finds the student using the number in the path, checks permission and fills the name box with Mkia. Close the form without saving and refresh the list. The original spelling should remain.

Open Edit again. Change the name to Mika and press Save. An ordinary HTML form sends POST with a hidden field named _method containing PATCH. Laravel uses that field to select update. The browser can therefore show POST while Laravel’s route list says PATCH.

If you see “Method Not Allowed,” compare the form action with the update path. Sending the change to /students/7/edit targets the screen that displays the form. Send it to /students/7 and check the hidden method field.`,
  `## Connect an input to a validation message

Add this fragment inside your form for the name field. The label lets someone click the word Name to focus the input.

\`\`\`html
<label for="student-name">Name</label>
<input id="student-name" name="name" value="{{ old('name') }}">
@error('name')
    <p>{{ $message }}</p>
@enderror
\`\`\`

The id links the label to the box. The name attribute decides which key travels to PHP. To see the difference, type Mika and leave the student number blank. Submit the form. Laravel sees a valid name and a missing number. Validation interrupts the method before it creates a Student object. On the next page load, old('name') retrieves Mika from the previous submission, so you only need to correct the number.

Now imagine the input has id="student-name" but no name attribute. The browser can still show what you typed. It will omit that field when submitting the form. If a filled box keeps producing a required-field error, inspect the submitted form data in the Network panel and compare its keys with the validation rules.`,
  `## Test a change with a before-and-after record

Begin with two fictional students. Record the values from storage before opening either form.

\`\`\`text
id   student_no   name
7    0017         Mika
9    0018         Lino
\`\`\`

Edit student 7 and submit the name Mika Reyes with number 0017. To understand ignore, cover row 7 with your hand. Can you find 0017 among the other students? No. The number is available to its current owner. Uncover the row and write Mika Reyes beside the original ID.

Next submit the name M. Reyes and the number 0018 for the same student. Cover row 7 again. This time row 9 already has the proposed number. The whole submission fails validation. Read row 7 again. Its name should still be Mika Reyes because the assignments occur after validation succeeds.

If you see M. Reyes after the error, first check the database. A form can redisplay rejected input to help the user correct it. A fresh read of the stored record tells you whether the change actually persisted.`,
  `## Find the grade for the correct term

Suppose Mika took course 4 twice. The first enrollment records 72 in 2025-B. The second records 86 in 2026-A. Both rows point to the same course title. The relationship must preserve which attempt earned each grade.

In a classroom controller that already has permission to read Mika’s record, try the following.

\`\`\`php
$attempts = $student->courses()
    ->wherePivot('term', '2026-A')
    ->get();

foreach ($attempts as $course) {
    echo $course->pivot->grade;
}
\`\`\`

The parentheses on courses() give you a relationship on which you can build a query. The word pivot refers to the intermediate enrollment row. The filter checks its term. Calling get runs the query and returns a collection, a group of results that PHP can loop over. For this example the output is 86.

If the loop prints nothing, check the spelling of the term and the student ID on each enrollment. If it prints a course but the grade is missing, check that the relationship includes grade in withPivot.`,
  `## Follow a picture from the form to the record

Imagine a teacher selects a 300 KB picture named class.png. In a form, the browser needs a way to send both ordinary text and the bytes that make up the image. The multipart encoding separates those pieces. This fragment assumes an authorized POST route for the selected student.

\`\`\`html
<form method="post" enctype="multipart/form-data">
    @csrf
    <label for="photo">Profile picture</label>
    <input id="photo" name="avatar" type="file">
    <button type="submit">Save picture</button>
</form>
\`\`\`

With no action attribute, this form submits to the current URL. Check that your POST route matches it. The key avatar must match the name used by the controller. If the server says the picture is required, inspect the request for that key and confirm that you selected a file.

After a successful save, look at avatar_path. Expect a relative storage path with a generated filename. Two teachers can upload different pictures both named class.png. Distinct generated names let the application retrieve the right file for each student.`,
  `## Read the reply one field at a time

An endpoint is a place where a client can send a particular request. Here the client asks for one student using GET. The server’s reply includes a status code, headers describing the reply and a body containing the actual data. JSON is a text format for exchanging structured values across programs.

Copy this fictional response into a separate PHP exercise.

\`\`\`php
$body = '{"data":{"id":7,"name":"Mika"}}';
$result = json_decode($body, true);
echo $result['data']['name'];
\`\`\`

The single quotes mark the whole PHP string. Inside it, JSON uses double quotes for keys and text values. The second argument true asks PHP to turn JSON objects into associative arrays. First follow the key data to the student. Then follow name to get Mika.

If you try $result['name'], PHP cannot find that key at the outer level. Before changing the endpoint, inspect the response body. Also check the status before reading data. An error reply might contain a message instead of a student, so a client needs a separate path for that case.`,
  `## Simulate two servers with a partner

Give two classmates a sheet each, marked A and B. Each sheet represents one running copy of the application. Put a third sheet on a shared desk. This represents storage both copies can reach. Serverless means a provider manages when these copies start and stop. Your code still runs on a computer.

Send a fictional sign-in request to A. Write “session S belongs to teacher 12” only on A’s sheet. Give the browser role a slip marked S to represent its session cookie. Ask B to display the teacher’s class list. B can read the slip but has no record connecting S to a user. The teacher may be asked to sign in again.

Repeat with the session entry on the shared desk. B can now find teacher 12 and check the class permissions. Fold A’s sheet away and try again. The result should stay the same.

If users lose their sessions only when requests switch servers, investigate whether both copies use the same session store and application key. A healthy database connection alone cannot demonstrate that session sharing works.`,
  `## Test the same rows with two releases

A release is a particular version of your application. A rollback puts an earlier version back into service. To see why the data needs its own plan, imagine two rows after adding the new column.

\`\`\`text
id   name           preferred_name
7    Mika Reyes     NULL
9    Leonardo Cruz  Lino
\`\`\`

In the new release, choose the display value with this PHP expression.

\`\`\`php
$display = $student->preferred_name ?? $student->name;
\`\`\`

The double question mark selects the value on the right when the value on the left is missing or null. For row 7 the screen shows Mika Reyes. For row 9 it shows Lino. The earlier release still reads name, so it displays Leonardo Cruz for row 9. Switching back to the newer code should show Lino again.

Now predict the result for an empty string. PHP accepts it as a present value, leaving the display blank. If blank means “use my original name,” trim the input and convert empty values to null before saving. Add that case to your release checks.`,
  `## Present one claim the audience can verify

Choose two fictional teachers, Ana and Ben. Assign student 7 to Ana. Prepare a small card showing the starting name Mika, the assigned teacher ID and the total number of students. Leave space for an observed result beside each prediction.

First show the starting card. Ask a classmate to predict what happens when Ben submits a correction through the classroom test client. For a signed-in teacher denied by the update policy, expect a 403 response. Read the record again and show that the name and owner are unchanged.

Repeat the same correction as Ana. Keep the student ID, proposed name and other fields identical. Now the name should change to Mika Reyes. The owner and the student count should stay the same. Changing just the teacher helps the audience isolate the permission decision.

If both requests fail, check their status codes before defending your claim. A 422 response might mean your test data failed validation. Resolve that issue, repeat the comparison and explain which observation finally supports your conclusion.`,
] as const;
