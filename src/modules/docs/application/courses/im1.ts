import type { Course } from "./types";
import { im1Walkthroughs } from "./im1-walkthroughs";

export const im1: Course = {
  slug: "im1",
  title: "Information Management 1",
  summary: "Year 2 · Semester 2. Build a student records application with PHP, Laravel and MySQL, then prepare a serverless release.",
  units: [
    {
      title: "PHP for first-time web developers",
      summary: "Follow a student record from a PHP value to a browser response.",
      lessons: [
        {
          title: "Your first PHP program",
          summary: "Run a file, store a name and a score, then use PHP to generate a web page.",
          body: `## Where does a web page come from?

Imagine that each student should see a greeting with their own name. You could write a separate page for every student. But when the greeting changes, you would have to edit every file. Instead, write one instruction that combines the greeting with a name. Try it with two invented names to see which part changes.

HTML is a language for marking up the structure of a page. A browser reads <h1>Hello, Mika!</h1> and displays a large heading. PHP is a programming language. It can calculate a score, choose a message and produce that HTML. The program that reads and runs PHP instructions is called the PHP interpreter.

- **Command** — Run a line in the terminal to ask a program to do something.
- **Source code** — Save PHP instructions in a file so you can rerun them after each change.

> [!TIP] Keep the terminal and editor side by side. Type php -v in the terminal. Put <?php in the file. Mixing those two places is a common first error.

## Run three lines

Open your class workspace. A text editor is where you write instructions. A terminal is where you type commands to run them. In the terminal, type the following command and press Enter.

\`\`\`bash
php -v
\`\`\`

Look for PHP 8.2 or later in the class environment. If the command is missing, check that you opened the PHP environment provided for the lab. A browser alone cannot run this file.

Create a plain text file named hello.php in the folder open in your terminal. Copy only the three lines inside the example. Save the file.

\`\`\`php
<?php
$name = 'Mika';
echo 'Hello, ' . $name . '!';
\`\`\`

Type this in the terminal, outside the file.

\`\`\`bash
php hello.php
\`\`\`

You should see **Hello, Mika!**. If PHP says it could not open the input file, compare the folder and file name. Some editors add a hidden .txt extension. If you see a parse error, check the quotes and the semicolon on the preceding line.

## Read the punctuation

1. The opening tag <?php tells the interpreter that PHP code begins here. A file containing only PHP can end without a closing tag.
2. A variable is a name for a value. The dollar sign is part of the variable name. PHP treats $name and $Name as different variables.
3. The equals sign assigns the value on its right to the variable on its left. The quotes mark a string, a sequence of characters. The quotes themselves are not printed.
4. The dots join strings. The space after the comma belongs to the first string. Remove that space and predict what will touch.
5. The echo instruction sends the result to the output. A semicolon ends each of these statements.

Change Mika to Jo, save and run the same command. You changed the data while keeping the rule intact.

## Make a calculation

Replace the contents of your practice file with this complete program. Before running it, calculate the answer on paper.

\`\`\`php
<?php
$correct = 9;
$total = 12;
$percent = ($correct / $total) * 100;
echo 'Score: ' . $percent . '%';
\`\`\`

Nine divided by twelve gives 0.75. Multiplying by 100 gives 75. The output is **Score: 75%**. A whole number like 9 is an integer. A fractional value like 0.75 is a float. The percent sign between quotes is text. Keep the numbers separate from their display labels so you can still calculate with them. Here we assume a quiz has at least one question because division by zero fails.

## Read a PHP file like a set of instructions

When PHP receives a file, it starts at the top. In ordinary code, a later instruction can use a value calculated earlier. In the next example, read the comment, cover the last line and predict what it will print. Save each complete example in a separate practice file and run it with php followed by the filename.

\`\`\`php
<?php
// Prices are in pesos. The discount is a percentage.
const DISCOUNT = 10;
$price = 80;
$copies = 3;
$subtotal = $price * $copies;
$savings = $subtotal * DISCOUNT / 100;
$due = $subtotal - $savings;
echo "Total for $copies copies: $due pesos";
\`\`\`

The two slashes begin a comment. PHP ignores the rest of that line. Use comments to record the meaning of a number or a decision. A constant such as DISCOUNT names a value you do not plan to reassign. A variable such as $copies can change between calculations.

Three copies cost 240 pesos. Ten percent of 240 is 24. Subtracting 24 leaves 216. Double quotes let PHP substitute the current values of simple variables. Change the outer quotes on the last line to single quotes. Now PHP prints the dollar signs and names literally. Switch back before continuing.

## Distinguish a number from its label

A student number like 007 is an identifier. Arithmetic would turn it into 7 and lose information. A quiz score of 7 really is a number. Both can appear identical on a screen, so inspect a value before assuming its type.

\`\`\`php
<?php
$studentNo = '007';
$score = 7;
$average = 7.5;
$enrolled = true;
$remark = null;

var_dump($studentNo, $score, $average, $enrolled, $remark);
var_dump('7' == 7);
var_dump('7' === 7);
\`\`\`

Read the five types in order. A string holds text. An int holds a whole number. A float holds an approximate number with a fractional part. A bool holds true or false. Null means an intentional absence of a value. An undefined variable is different because the program has not assigned it at all.

The loose comparison == can convert values before comparing them. Here it gives true. The strict comparison === also requires the same type, so the second answer is false. For form data, first validate what was sent, then deliberately convert it to the type your calculation needs. Converting arbitrary text to an integer at the outset can silently produce zero.

## Calculate with operators

Suppose 23 students need groups of five. Ordinary division gives 4.6. You also need to know how many full groups you can make and how many people are left.

\`\`\`php
<?php
$students = 23;
$size = 5;
$full = intdiv($students, $size);
$left = $students % $size;
echo "$full full groups and $left students left";
\`\`\`

The built-in function intdiv returns the integer quotient. The remainder operator % gives 3 because 23 equals four groups of five plus three. The operators +, -, * and / add, subtract, multiply and divide. Multiplication happens before addition. Compare 2 + 3 * 4 with (2 + 3) * 4. The results are 14 and 20. Parentheses make the intended calculation explicit.

Try 25 students and then 4 students. In both cases check that full groups times group size plus the remainder reconstructs your original count. A group size of zero is invalid. The next reading shows how to check conditions before calculating.

## Understand a request and its response

Open the browser’s Network panel, refresh hello.php and select its request. The method GET asks to read a resource. The path /hello.php identifies what you asked for. A status code describes the outcome. For example, 200 means success and 404 means the requested resource could not be found. A response header such as Content-Type tells the browser how to interpret the body. The body contains the actual result.

Change the score in the PHP file without refreshing the browser. The old page remains on screen because you are looking at the previous response. Refreshing sends a new request. Each ordinary PHP request starts its variables afresh. Storing a score in a variable does not save it for tomorrow. Later you will use a database for that.

## Send the result to a browser

In an empty practice folder containing only hello.php, change the final line to the following.

\`\`\`php
echo '<h1>Score: ' . $percent . '%</h1>';
\`\`\`

Running php hello.php prints the angle brackets as text in the terminal. Now use the class PHP web server. If your PHP terminal and browser run on the same computer, start the local practice server from that folder with the command below. In a hosted lab use the instructor’s preview address instead.

\`\`\`bash
php -S 127.0.0.1:8000
\`\`\`

Visit http://127.0.0.1:8000/hello.php in the local browser. Leave the terminal running. The browser asks for the file over HTTP, the set of rules used to exchange web requests and responses. The server runs PHP, which creates the response. The browser receives the heading and draws it. View the page source. You should see the HTML heading and the number 75. The calculation happened before the response left the server.

## Practice

Change the score to 7 out of 10. Save, refresh and compare the terminal output with the browser’s page source. Then change only h1 to p in both tags. What changes about the score? Stop your own local practice server with Ctrl+C when finished.

## Check your reasoning

The calculation produces 70 in both cases. The p tags mark a paragraph, so the text usually looks smaller. The tags affect presentation. The assignment and arithmetic determine the value. If the browser shows the PHP instructions themselves, check that you used the server URL instead of opening the file directly.`
        },
        {
          title: "Decisions, lists and functions in PHP",
          summary: "Turn a single pass or fail decision into a reusable calculation for a whole class.",
          body: `## How do we decide who passed?

Suppose a quiz score of 75 or higher counts as passing. Start with one score. Save this complete file as grades.php and run php grades.php from its folder.

\`\`\`php
<?php
$score = 75;
$passed = $score >= 75;
var_dump($passed);
if ($passed) {
    echo 'Pass';
} else {
    echo 'Review';
}
\`\`\`

The comparison >= asks whether the left side is greater than or equal to the right side. The answer is a boolean, a value that can be true or false. The assignment stores that answer in $passed. The diagnostic function var_dump shows both the type and the value. Expect bool(true) followed by Pass.

The condition inside parentheses controls which block runs. Braces group the instructions in each block. Try 74, 75 and 76 in turn. Only 74 should print Review. Changing >= to > would reject the boundary score of 75. A boundary is a value where the decision changes, so test it explicitly.

- **Condition** — A question with a true or false answer, such as whether a score reaches 75.
- **Branch** — The instructions PHP follows for one answer.

> [!TIP] Trace 74, 75 and 76 on paper. Only the middle score can tell you whether the rule uses > or >=.

## Why a missing grade needs its own value

Zero means the quiz was graded and earned no points. The special PHP value null means we have no grade yet. To check both type and value use ===. Its opposite is !==. A single = assigns a value, so writing $score = 75 inside a condition accidentally changes the score.

\`\`\`php
<?php
$score = null;
if ($score === null) {
    echo 'Pending';
} elseif ($score >= 75) {
    echo 'Pass';
} else {
    echo 'Review';
}
\`\`\`

PHP checks these branches in order. The first match wins. Run it again with 0. That score is present, so it reaches the comparison and prints Review.

## Store several values

An array groups values under keys. For a simple list, PHP automatically numbers the positions from zero. A record can use descriptive keys instead. Run this as a new file.

\`\`\`php
<?php
$student = [
    'name' => 'Mika',
    'scores' => [75, 64, null, 91]
];
echo $student['name'];
echo PHP_EOL;
echo $student['scores'][1];
\`\`\`

The arrow => pairs a key with a value. First read the scores key to get the list. Then read position 1 to get the second score, 64. PHP_EOL starts a new line in terminal output. An undefined array key warning means you asked for a position or name that is absent. Check the spelling and count positions from zero.

## Repeat a decision and trace the result

Append the following code to the same file without adding another PHP opening tag.

\`\`\`php
$count = 0;
foreach ($student['scores'] as $score) {
    if ($score !== null && $score >= 75) {
        $count++;
    }
}
echo PHP_EOL . 'Passed: ' . $count;
\`\`\`

A loop repeats a block. On each pass foreach gives $score the next value. The && operator requires both conditions to be true. If the first one fails, PHP skips the second. The ++ operator adds one. Initialize the counter before the loop so it remembers earlier passes.

| Score | Decision | Count afterward |
| --- | --- | --- |
| 75 | Meets the threshold | 1 |
| 64 | Too low | 1 |
| null | Skip the missing grade | 1 |
| 91 | Meets the threshold | 2 |

Move the initialization inside the loop on paper. The final pass would start again at zero and report just one success. Tracing the values helps explain why placement matters.

## Give the calculation a name

A function packages instructions so several students can use the same calculation. The parameter $scores is a local name for the input. The word array declares the expected input type. The int after the colon declares a whole-number result. Return sends a value to the caller and ends the function.

\`\`\`php
<?php
function passingCount(array $scores): int {
    $count = 0;
    foreach ($scores as $score) {
        if ($score !== null && $score >= 75) {
            $count++;
        }
    }
    return $count;
}

echo passingCount([75, 64, null, 91]) . PHP_EOL;
echo passingCount([72, 87]) . PHP_EOL;
\`\`\`

Expect 2 and then 1. Each call starts a fresh counter. Returning a number lets the caller display it or use it in another calculation. This example assumes each entry has already been checked as a score from 0 to 100 or null. The array declaration alone cannot check its contents.

## Choose a loop and control its progress

Use foreach when you already have entries to visit. A for loop is useful when you need a sequence of positions. A while loop repeats as long as its condition stays true. Here are two ways to print the same seat numbers.

\`\`\`php
<?php
for ($seat = 1; $seat <= 3; $seat++) {
    echo $seat . PHP_EOL;
}

$seat = 1;
while ($seat <= 3) {
    echo $seat . PHP_EOL;
    $seat++;
}
\`\`\`

Read the for header from left to right. Set the first seat once. Check the condition before every pass. Increase the seat after each pass. Both loops print 1, 2 and 3. When the number becomes 4, the condition fails. Forgetting the increment in the while loop would keep the condition true forever. Stop an accidental endless terminal program with Ctrl+C.

Use continue to skip the rest of the current pass. Use break to leave the loop entirely. Find the first missing score by tracing this example.

\`\`\`php
<?php
$scores = ['Mika' => 80, 'Jo' => null, 'Lino' => null];
foreach ($scores as $name => $score) {
    if ($score !== null) {
        continue;
    }
    echo "Ask $name about the missing score";
    break;
}
\`\`\`

The key is the name and the value is the score. Mika already has a grade. Jo is the first missing entry, so the message names Jo and the loop ends. Remove break and predict which other name appears.

## Work with a list of records

A class list is a list of related records. Each record has named fields. Begin with two records, append a third and look up an optional field.

\`\`\`php
<?php
$students = [
    ['name' => '  Mika ', 'score' => 80],
    ['name' => 'Jo', 'score' => 0],
];
$students[] = ['name' => 'Lino'];

echo count($students) . PHP_EOL;
foreach ($students as $row) {
    $name = trim($row['name']);
    $score = $row['score'] ?? 'Pending';
    echo "$name: $score" . PHP_EOL;
}
\`\`\`

Empty brackets append a new element. Count reports three records. Trim removes surrounding whitespace. The ?? operator supplies a fallback only for a missing key or null value. Jo’s zero survives. Lino gets Pending. The shorter expression using ?: would replace zero too, because zero counts as false in a condition.

Use isset to ask whether a key has a non-null value. Use array_key_exists when a key holding null must still count as present. For a roster, an explicit null might mean a teacher marked a submission pending, while an absent key might mean the import file lacked a column.

## Give a function a clear contract

A **function** packages a decision you want to repeat. Here the question is “Which label belongs beside this score?”

- **Parameter** — A name in the definition, such as \`$score\`.
- **Argument** — A value supplied by a call. In \`resultLabel(75, 80)\`, PHP assigns 75 to the score and 80 to the minimum.
- **Scope** — Where a name is available. Each call gets its own local variables, so changing the minimum for one student does not change the next call.

> [!TIP] Put \`declare(strict_types=1);\` first after \`<?php\`. The 1 switches on strict scalar type checks for calls made from this file. Without it, PHP can convert the text \`'75'\` to the integer \`75\` for you. Here that mismatch raises a \`TypeError\` before the function runs. Other files choose their own setting.

\`\`\`php
<?php
declare(strict_types=1);

function resultLabel(?int $score, int $minimum = 75): string {
    if ($score === null) {
        return 'Pending';
    }
    if ($score < 0 || $score > 100) {
        return 'Invalid';
    }
    return $score >= $minimum ? 'Pass' : 'Review';
}

echo resultLabel(75) . PHP_EOL;
echo resultLabel(75, 80) . PHP_EOL;
echo resultLabel(null) . PHP_EOL;
\`\`\`

Read the output one line at a time. **PHP_EOL** ends each line. The return type \`: string\` promises a text label.

1. **Pass** — The default in \`int $minimum = 75\` applies when the second argument is missing. Equality counts because the operator is \`>=\`.
2. **Review** — A minimum of 80 replaces the default. The ternary operator \`condition ? yes : no\` chooses the second label when 75 falls short.
3. **Pending** — The question mark in \`?int\` allows an integer or null. Here the first return ends the call before any comparison.

## Is a score of zero missing?

A form typically sends text. Append this example to the same file. Change the input to \`'75'\`, \`'absent'\` and \`'120'\` in turn.

\`\`\`php
$input = '0';
$score = filter_var($input, FILTER_VALIDATE_INT);
if ($score === false) {
    echo 'Enter a whole number';
} else {
    echo resultLabel($score);
}
\`\`\`

**Zero is a valid integer.** The strict comparison \`=== false\` catches failed validation without rejecting zero. Zero prints Review. The three replacements print Pass, Enter a whole number and Invalid respectively. Notice how 120 has the correct type but breaks the score range rule.

## Pass behavior to another function

A callback is a function handed to other code to run. Suppose you need to extract the names of students who passed. Keep only qualifying records, then transform each remaining record into a name.

\`\`\`php
<?php
$rows = [
    ['name' => 'Jo', 'score' => 60],
    ['name' => 'Mika', 'score' => 75],
    ['name' => 'Lino', 'score' => 90],
];
$minimum = 75;
$passes = function (array $row) use ($minimum): bool {
    return $row['score'] >= $minimum;
};
$selected = array_filter($rows, $passes);
$names = array_map(fn (array $row) => $row['name'], $selected);
echo implode(', ', $names);
\`\`\`

The anonymous function has no declared name. Assigning it to $passes lets array_filter call it once per row. The use clause captures the current threshold from outside the function. This function with its captured value is a closure. The short fn expression is an arrow function. It returns its expression automatically and can capture outer variables by value without a use clause.

The output is Mika, Lino. Array_filter keeps the original keys, so the first passing row still has key 1. Use array_values when you need a fresh list beginning at zero. This matters when converting the result to JSON. Later you will recognize the same callback pattern in routes and collections.

## Choose a label with match

\`\`\`php
<?php
$status = 'late';
$message = match ($status) {
    'submitted' => 'Ready to grade',
    'late' => 'Check the submission time',
    default => 'Ask for the submission',
};
echo $message;
\`\`\`

A match expression compares strictly and returns the value of the matching arm. Here it prints Check the submission time. Change the input to 'Late' and it takes the default arm because capitalization matters. Use a chain of conditions for ranges such as scores. Use match for a small set of exact values.

## Practice

Calculate the mean of recorded scores. Start with a running sum and a count, both zero. Add to both only when a score is present. Try [0, null, 90], [75] and an empty list. Decide what an empty result should mean before dividing.

## Check your reasoning

The first mean is 45 because zero is a recorded score. The second is 75. Return null for an empty list so the page can say “No grades yet.” Compare your calculation with this solution. The question mark allows a float or null as the return value.

\`\`\`php
function meanScore(array $scores): ?float {
    $sum = 0;
    $count = 0;
    foreach ($scores as $score) {
        if ($score !== null) {
            $sum += $score;
            $count++;
        }
    }
    if ($count === 0) {
        return null;
    }
    return $sum / $count;
}
\`\`\`

The shorthand $sum += $score adds the current score to the previous sum and saves the result. Test the function by calling var_dump(meanScore([0, null, 90])) in your PHP file.`
        },
        {
          title: "From an HTML form to a PHP object",
          summary: "Read a form submission, check its input and separate a classroom rule from the page that shows it.",
          body: `## What happens after clicking a button?

So far the programmer typed every value into a file. A form lets the reader supply a value instead. Build a small attendance checker that shows whether a student needs a conversation with the teacher after three absences. Use invented counts and leave names out of the exercise.

Create attendance.php in your practice folder. Start the local class server as in the first lesson. Save the following HTML in the file and visit /attendance.php.

\`\`\`html
<form method="get" action="attendance.php">
  <label for="count">Absences</label>
  <input id="count" name="absences" type="number" min="0" required>
  <button type="submit">Check attendance</button>
</form>
\`\`\`

The form groups the input and button. The label uses the input’s id so clicking the label focuses that field. The name supplies the key sent to the server. The action tells the browser where to send the request. Using GET makes the browser put the submitted value in the URL.

Enter 3 and submit. Look for attendance.php?absences=3. The question mark begins the query string. The key is absences and its value arrives as text. The browser loads the same form again because the file has no instruction yet to use that value. Avoid putting confidential values in a URL because it can appear in browser history and logs.

- **Browser** — Sends the form fields as name and value pairs.
- **Server** — Runs PHP to check those values and decide what to save.

> [!TIP] Inspect the request payload in the Network panel. The input’s name becomes the key PHP reads. Changing its visible label alone does not change the key.

## Read and check the submitted value

Append this PHP block below the form. Refresh the address containing the query string.

\`\`\`php
<?php
if (isset($_GET['absences'])) {
    $count = filter_input(INPUT_GET, 'absences', FILTER_VALIDATE_INT);
    if ($count === false || $count === null || $count < 0) {
        echo '<p>Enter a whole number of zero or more.</p>';
    } elseif ($count >= 3) {
        echo '<p>Arrange a conversation.</p>';
    } else {
        echo '<p>No follow-up needed.</p>';
    }
}
\`\`\`

PHP provides an array called $_GET for query parameters. The isset check skips the result on the first visit when there is no value. The filter asks for an integer. A failed validation returns false and a missing field can return null. The || operator means that any one of the listed problems is enough to reject the input.

Zero is valid. Using strict comparisons keeps zero separate from false. Try the addresses ending in ?absences=0, ?absences=3 and ?absences=-1. Editing the address directly bypasses the input’s minimum, which is why the server must check the value too.

## Handle text safely and understand POST

GET is useful for reading or filtering information. A form that requests a change normally uses POST. The form fields travel in the request body, so the URL alone will not reproduce the submission. POST still requires HTTPS for privacy. This practice page previews a name without saving anything. Save it as preview.php.

\`\`\`php
<form method="post">
  <label>Display name <input name="name" required></label>
  <button>Preview</button>
</form>
<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $raw = $_POST['name'] ?? '';
    $name = is_string($raw) ? trim($raw) : '';
    if ($name === '') {
        echo '<p>Enter a name.</p>';
    } else {
        $safe = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
        echo '<p>Hello, ' . $safe . '</p>';
    }
}
\`\`\`

On the first visit the browser uses GET. The condition fails and only the form appears. Submit the name Ana & Jo. Open the response source. The ampersand is encoded as &amp; so the browser displays a literal ampersand. Try <b>Jo</b>. You should see the angle brackets and letters as text.

Validation asks whether a value is acceptable. Escaping prepares a value for the place where it will be displayed. This example escapes HTML text. Laravel’s usual Blade double braces do this for you. An HTML escape does not make a value safe to paste into SQL. Use bound database parameters for queries.

## Remember information between requests

A normal variable belongs to one request. A session keeps data across requests. PHP usually puts an identifier in a browser cookie and uses that identifier to locate session data on the server. Save this as visits.php. Start the session before printing anything because PHP may need to send a cookie header.

\`\`\`php
<?php
session_start();
$_SESSION['visits'] = ($_SESSION['visits'] ?? 0) + 1;
echo 'Visits in this session: ' . $_SESSION['visits'];
\`\`\`

Refresh twice after opening the page. In a new session the values are 1, 2 and 3. Open a separate private browsing session and compare the count. Two ordinary tabs in one browser profile usually share the same session cookie. A visit count alone proves nothing about identity. A real sign-in must verify the person before associating an account with that session.

For a form that changes stored records, the server must also check who is allowed to make the change and whether the request carries the expected anti-forgery token. Laravel provides these checks through authorization and CSRF protection. The preview exercise intentionally makes no database change.

## PHP: What is OOP?

Object-oriented programming (OOP) organizes a program around things with their own data and behavior. Imagine a class register. Each student has a number of absences. A teacher can record an absence or ask whether a student needs a reminder. Those last two actions depend on which record the teacher is holding.

With separate variables, a function must receive the right count every time. An object keeps the count together with the operations that use it. Calling the same method on two different records can give two different answers. As you read the example, identify what each object knows, what it can do and which details the caller needs to see.

## PHP classes and objects

Suppose a second page needs the same attendance rule. Copying the comparison into both files makes it easy to miss a change. A class describes the data and actions that belong together. An object is one instance created from that description. A property stores its data and a method is a function on the object.

Save this independent example as rule.php and run php rule.php in the terminal.

\`\`\`php
<?php
class Attendance {
    private int $absences;

    public function __construct(int $count) {
        $this->absences = $count;
    }

    public function needsReview(): bool {
        return $this->absences >= 3;
    }
}

$first = new Attendance(2);
$second = new Attendance(3);
var_dump($first->needsReview());
var_dump($second->needsReview());
\`\`\`

> [!TIP] Read \`$this->name\` as “the name on this particular object.” The arrow selects a member on an object. Later, \`ClassName::CONSTANT\` will look up a value on the class itself.

## PHP constructors

A constructor runs automatically when you create an object with new. With new Attendance(2), PHP allocates an Attendance object and passes 2 into its __construct method. The parameter $count exists only during that call. The property $this->absences keeps its value after the call finishes. You can now ask the object for a decision without supplying the number again.

Try predicting what happens if you remove the argument. Because the constructor requires an integer and supplies no default, PHP raises an ArgumentCountError. Later you will give a new record a default of zero.

1. The word new creates an object and calls its constructor, the method named __construct.
2. Inside the constructor, $this means the object being created. The arrow -> accesses a property or method. The first object stores 2 and the second stores 3.
3. Private limits direct access to the property to this class. Public makes the method callable from outside.
4. Calling needsReview reads the current object’s count and returns a boolean. Expect bool(false) and then bool(true).

The constructor assumes the caller has already checked the count. To use this class with the form, put only the PHP opening tag and class definition in Attendance.php. In the form’s PHP block add the line below before the first condition. The special constant __DIR__ gives the folder containing the current file. The instruction loads the class once.

\`\`\`php
require_once __DIR__ . '/Attendance.php';
\`\`\`

Replace the condition $count >= 3 in the form with (new Attendance($count))->needsReview(). Keep the validation before that condition. Run the same three addresses again. The displayed decisions should stay the same.

## PHP destructors

When PHP releases an object, it may need to clean up a resource that the object was using. A destructor is a method named __destruct with no parameters. Run this small program in its own file and predict when the last reference disappears.

\`\`\`php
<?php
class PracticeRegister {
    public function __construct() {
        echo "Opened" . PHP_EOL;
    }

    public function __destruct() {
        echo "Released" . PHP_EOL;
    }
}

$book = new PracticeRegister();
$secondName = $book;
unset($book);
echo "Still available" . PHP_EOL;
unset($secondName);
echo "Finished" . PHP_EOL;
\`\`\`

Expect Opened, Still available, Released and Finished in that order. The first unset removes a variable but the other name still refers to the same object. Once the last reference disappears in this simple example, PHP runs the destructor. Circular references or script shutdown can change the timing. Save grades explicitly when the teacher confirms a change. A destructor is a poor place to rely on a critical database write.

## PHP access modifiers

Ask who should be allowed to change a count. Public permits direct access from outside the class. Protected restricts access to the class and its inheritance family. Private restricts access to the class that declares the member. These are rules for PHP code. Deciding which signed-in person can update a real student record is a separate authorization decision.

What stops a second part of the application from recording a negative absence count? A form can reject bad input, but a command-line import could bypass that form. Encapsulation means keeping the data together with the operations that are allowed to change it. Put the rule in the object so every caller encounters the same check.

\`\`\`php
<?php
final class AttendanceRecord {
    public const REVIEW_AT = 3;

    public function __construct(
        public readonly string $student,
        private int $absences = 0
    ) {
        if ($absences < 0) {
            throw new InvalidArgumentException('Absences cannot be negative.');
        }
    }

    public function markAbsent(): void {
        $this->absences++;
    }

    public function needsReview(): bool {
        return $this->absences >= self::REVIEW_AT;
    }
}

$mika = new AttendanceRecord('Mika', 2);
$jo = new AttendanceRecord('Jo');
$mika->markAbsent();
var_dump($mika->needsReview(), $jo->needsReview());
\`\`\`

The shorter constructor syntax is called constructor property promotion. PHP declares and initializes a property for each constructor parameter with a visibility keyword. It replaces the separate declaration and assignment you saw earlier. The default count is zero.

- Public makes the student name readable from outside. Readonly prevents assigning a different name after initialization.
- Private hides the count from callers. They can mark a new absence through a method that increases the count by exactly one.
- Void says that the method performs an action without returning a result.
- Final prevents another class from extending this class. The constant belongs to the class. Use self::REVIEW_AT inside it or AttendanceRecord::REVIEW_AT outside it.

Mika reaches three and Jo stays at zero. The output is true followed by false. If you write $copy = $jo, both variables refer to the same object. Calling a method through $copy affects Jo’s record too. To experiment with an independent copy of this simple record, use $copy = clone $jo. Cloning an object that contains other objects requires extra care because the default clone is shallow.

## Handle a failed operation

Append this test to the AttendanceRecord file. Try creating the object with a negative count and then with two absences.

\`\`\`php
try {
    $record = new AttendanceRecord('Lino', -1);
    echo 'Record created';
} catch (InvalidArgumentException $problem) {
    echo $problem->getMessage();
} finally {
    echo PHP_EOL . 'Check complete';
}
\`\`\`

Throw interrupts the ordinary sequence. PHP looks for a catch block that accepts the exception type. With -1 the constructor stops and the success message is skipped. With 2 the success message appears and catch is skipped. Finally runs in both cases. Catch only failures you can respond to. In a public page, display a helpful message you control and keep internal exception details out of the response.

## PHP inheritance

A scholarship student is still a student. Let the parent class provide the common name formatting and let the child specialize the description. Save the following example separately.

\`\`\`php
<?php
class Student {
    public function __construct(protected string $name) {}

    public function label(): string {
        return $this->name;
    }
}

class Scholar extends Student {
    public function label(): string {
        return parent::label() . ' (scholar)';
    }
}

echo (new Student('Jo'))->label() . PHP_EOL;
echo (new Scholar('Mika'))->label();
\`\`\`

The child inherits the constructor. Its label method overrides the parent method. The expression parent::label() reuses the original implementation for this same object, then appends a suffix. The results are Jo and Mika (scholar). Calling $this->label() inside that override instead would call the override again and again. When a child defines its own constructor it must explicitly call parent::__construct if it needs the parent initialization.

## PHP class constants

A class constant names a value shared by the class. Return to AttendanceRecord and find REVIEW_AT. Inside the class self::REVIEW_AT refers to the declared threshold. Outside it, use AttendanceRecord::REVIEW_AT because the constant is public. You can read it before constructing any record.

Append the following lines to the AttendanceRecord file. A threshold of three should produce 3 and bool(true). Change only the declaration to four and predict both results. The test record always sits exactly at the threshold.

\`\`\`php
echo AttendanceRecord::REVIEW_AT . PHP_EOL;
$boundary = new AttendanceRecord('Jo', AttendanceRecord::REVIEW_AT);
var_dump($boundary->needsReview());
\`\`\`

## PHP abstract classes

Imagine a report that always shows a heading followed by a line of text. All reports can share the formatting rule, but a score report calculates a different line from an attendance report. Start a fresh file.

\`\`\`php
<?php
abstract class Report {
    public function render(): string {
        return 'Student report: ' . $this->line();
    }

    abstract protected function line(): string;
}

class ScoreReport extends Report {
    public function __construct(private int $score) {}

    protected function line(): string {
        return 'Score ' . $this->score;
    }
}

$report = new ScoreReport(91);
echo $report->render();
\`\`\`

An abstract class describes an incomplete design. You cannot create a plain Report. Extends makes ScoreReport a child class. The child inherits render and supplies the missing line method. Protected allows the parent and its children to call that method. Code outside the family uses the public render method.

Trace the call. PHP enters the inherited render method. The current object is a ScoreReport, so the line call uses its implementation. The result is Student report: Score 91. A child can also replace an inherited non-final method with a compatible implementation. That is overriding. Later, when you see a controller extending a base controller, identify which methods it defines and which it inherits.

## PHP interfaces

A teacher wants to see an attendance reminder on a screen today and in a text report tomorrow. Keep the decision separate from the delivery format. An interface lists the operations a collaborator promises to provide. A class that implements it must supply those operations.

\`\`\`php
<?php
interface Reminder {
    public function message(string $name): string;
}

final class FriendlyReminder implements Reminder {
    public function message(string $name): string {
        return "Please see me after class, $name.";
    }
}

final class ReportReminder implements Reminder {
    public function message(string $name): string {
        return "Follow up with $name";
    }
}

final class AttendanceDesk {
    public function __construct(private Reminder $reminder) {}

    public function review(string $name, int $count): string {
        if ($count < 3) {
            return 'No action';
        }
        return $this->reminder->message($name);
    }
}

$desk = new AttendanceDesk(new FriendlyReminder());
echo $desk->review('Jo', 3) . PHP_EOL;
$report = new AttendanceDesk(new ReportReminder());
echo $report->review('Jo', 3);
\`\`\`

Start at the bottom. The inner new creates a reminder. The outer new passes it to the desk. This is constructor dependency injection. The desk needs a reminder and receives one from the caller. Storing another object to do part of the work is composition.

Both calls use the same review method and the same threshold. Each reminder responds differently to message. That ability to use different implementations through a common interface is polymorphism. Change both counts to two. Each call now returns No action before asking the reminder for any message.

Laravel’s service container can construct many concrete classes and supply their dependencies automatically. If a constructor requests an interface, the application generally needs to tell the container which implementation to supply. A binding connects the interface to that implementation. You just performed that choice by hand.

## PHP traits

A trait groups methods that classes can include with use. A static method belongs to a class and can run without a particular instance. Compare the two calls in this file.

\`\`\`php
<?php
trait HasLabel {
    public function label(): string {
        return strtoupper($this->name);
    }
}

final class Section {
    use HasLabel;

    public function __construct(public string $name) {}

    public static function fromInput(string $raw): self {
        return new self(trim($raw));
    }
}

$section = Section::fromInput('  north  ');
echo $section->label();
\`\`\`

## PHP static methods

The double colon calls fromInput on the class. There is no $this inside that static method. It creates a Section, trims the input and returns the new instance. The arrow then calls label on that instance. The trait expects the class to have a name property. The result is NORTH. A trait supplies reusable code. An interface specifies a promise that different classes can fulfill.

## PHP static properties

An instance property belongs to one object. A static property belongs to the class and can change while the program runs. Compare a shared counter with the name on each badge.

\`\`\`php
<?php
final class Badge {
    private static int $issued = 0;

    public function __construct(public string $name) {
        self::$issued++;
    }

    public static function countIssued(): int {
        return self::$issued;
    }
}

echo Badge::countIssued() . PHP_EOL;
$first = new Badge('Mika');
$second = new Badge('Jo');
echo $first->name . PHP_EOL;
echo Badge::countIssued() . PHP_EOL;
\`\`\`

The output is 0, Mika and 2. Both constructor calls update the same counter. Notice the dollar sign in self::$issued. A class constant such as self::REVIEW_AT has no dollar sign and cannot be incremented. A static counter is local to the running program. Use persistent storage for totals that must survive requests or be shared across servers.

## Trace your own change

Write a third reminder called ParentReminder. Give it the message “Please contact the adviser for Jo” when passed Jo. Keep AttendanceDesk unchanged. Test counts 2 and 3 and explain why only one result depends on the reminder. If PHP reports an unimplemented method, compare the spelling, parameter type, visibility and return type with the interface.

## PHP namespaces

As your project grows, two files might both define a class called Student. A namespace gives each class a qualified name. Composer can load the right file automatically. Try this small project before creating a Laravel application. In a new directory create a file named composer.json and a folder named src beside it.

\`\`\`json
{
  "autoload": {
    "psr-4": {
      "School\\\\": "src/"
    }
  }
}
\`\`\`

JSON uses two backslashes to represent one literal backslash. This mapping tells Composer to look under src for classes beginning with School followed by a backslash. Inside src create Student.php with matching capitalization.

\`\`\`php
<?php
namespace School;

final class Student {
    public function __construct(public string $name) {}
}
\`\`\`

Beside composer.json create index.php. The use declaration lets the current file refer to School\\Student by its shorter name. The require line loads Composer’s generated class loader.

\`\`\`php
<?php
use School\\Student;

require __DIR__ . '/vendor/autoload.php';

$student = new Student('Mika');
echo $student->name;
\`\`\`

From the folder containing composer.json run these commands in the class environment.

\`\`\`bash
composer dump-autoload
php index.php
\`\`\`

Expect Mika. When PHP first encounters new Student, the loader maps School to src and looks for Student.php. If the class cannot be found, check the namespace, exact filename, mapping and generated autoload file. A use declaration alone never reads a file.

The same keyword has three jobs you can now distinguish. At the top of a file use imports a name. Inside a class it includes a trait. After an anonymous function’s parameter list it captures outer variables.

## PHP iterables

A roster might arrive as an array already in memory or as records produced one at a time. If a function only needs to visit the names in order, type its parameter as iterable. PHP accepts an array or an object implementing Traversable. A generator is one such object.

\`\`\`php
<?php
function namesFromRegister(): Generator {
    yield 'Mika';
    yield 'Jo';
}

function printRoster(iterable $names): void {
    foreach ($names as $name) {
        echo $name . PHP_EOL;
    }
}

printRoster(['Mika', 'Jo']);
printRoster(namesFromRegister());
\`\`\`

Both calls print Mika followed by Jo. Calling namesFromRegister creates a generator. When foreach asks for the first item the function reaches yield and pauses. The next iteration resumes at that point and yields Jo. This lets a producer supply one item at a time. A return statement would end the generator.

Try adding a third yield. Only the second call should gain another line. A generator that has run to completion cannot simply be rewound like an array. Call the function again for another pass. Laravel’s lazy collections use this kind of iteration to process large sets of records. Avoid assuming every iterable supports indexing or count.

## Exchange records as JSON

A PHP array exists inside the running program. A browser or another application needs a format it can read. JSON is text that represents values, lists and objects. Run this separate PHP file and compare the text it sends with the record it reconstructs.

\`\`\`php
<?php
$record = ['name' => 'Mika', 'score' => 91];
$text = json_encode($record, JSON_THROW_ON_ERROR);
echo $text . PHP_EOL;
$received = json_decode($text, true, 512, JSON_THROW_ON_ERROR);
echo $received['score'] + 1;
\`\`\`

The first line of output is {"name":"Mika","score":91}. Passing true to json_decode asks for associative arrays for JSON objects. The number 512 is the permitted nesting depth in this call. The last argument asks for an exception if conversion fails. The score is still numeric, so the next output is 92. A valid JSON document may still be missing required fields. Check the structure and values before trusting them.

## Read a chain of method calls

\`\`\`php
<?php
final class Roster {
    private array $names = [];

    public function add(string $name): self {
        $this->names[] = $name;
        return $this;
    }

    public function display(): string {
        return implode(', ', $this->names);
    }
}

$roster = new Roster();
echo $roster->add('Mika')->add('Jo')->display();
\`\`\`

Read left to right. The first add stores Mika and returns the same object. The second add receives that object and stores Jo. Display returns a string, ending the chain. The result is Mika, Jo. If you call another add after display, PHP will complain because the receiver is now text. Check each return type when reading a chain.

In a framework route, Route::get starts with a class-style call. Laravel’s Route facade forwards the call to the router. A following arrow calls a method on the returned route object. In a model query, the builder collects conditions until an operation such as get retrieves the rows. Identify the object at each arrow before trying to memorize the whole expression.

## Check your readiness

Explain how a request reaches the server, why a missing value differs from zero, how an array becomes JSON and why a constructor might request an interface. Then write a small Student class that accepts a name and a nullable score. Give it a method that returns Pending for null and the numeric score as text otherwise. Test 0, null and 91. If zero disappears, inspect the comparison before changing the view.

## How a framework organizes this work

The form now mixes HTML, input checks and a decision. In a larger application a framework provides a shared structure for these tasks. Laravel is a PHP framework. Its model–view–controller pattern gives each responsibility a home.

- The controller receives the request and coordinates the input checks.
- The model represents the application’s data and behavior. The attendance class is a small example of a rule that can live outside the controller.
- The view turns the result into HTML. It can change the text or layout without changing the threshold.

Imagine tracing the input 3. A controller checks it, the rule produces true and a view displays the reminder. The next reading shows how a URL reaches that controller.

## Practice

Change the threshold to four in one place. Test 0, 3, 4 and a negative value. Then change the reminder text without changing the threshold. Explain to a partner why those edits belong in different places.

## Check your reasoning

Zero and three now give no follow-up. Four triggers the reminder. Negative values should still fail validation before the object is created. The comparison belongs in needsReview. The wording belongs in the HTML output. If changing the method has no effect, check whether the form still uses its original hard-coded comparison.`
        }
      ]
    },
    {
      title: "Getting started with Laravel",
      summary: "Build a student directory with predictable URLs and reusable views.",
      lessons: [
        {
          title: "From URL to controller",
          summary: "Read route parameters, constrain them and follow a request into a controller.",
          body: "## Create your first Laravel project\n\nYou have already written PHP that reads a request and returns a page. Laravel provides a router, a component that connects an HTTP method and a path to the code that should answer. Start with one greeting so you can see that connection before adding a controller.\n\n- **Composer** — Downloads the PHP packages the application depends on.\n- **Artisan** — Runs commands for a project that already exists.\n\n> [!TIP] Look for the file named artisan before running php artisan. If you see only the new project folder, enter it first.\n\nIn the class PHP environment open the terminal in a fresh practice folder. Composer is the dependency manager that downloads the PHP libraries a project requires. The first command checks that it is available. The second creates a Laravel 12 project in a new roster folder. The cd command enters that folder.\n\n```bash\ncomposer --version\ncomposer create-project laravel/laravel roster \"^12.0\"\ncd roster\nphp artisan route:list\n```\n\nArtisan is the command-line tool included in the project. The list shows the methods and paths the application recognizes. If PHP cannot open artisan, look for the roster folder and enter it first.\n\nIn routes/web.php, below the existing Route import, add this definition. The double colon calls a method on the Route class. The small function after the comma runs when someone visits /hello with GET. Return supplies the response text.\n\n```php\nRoute::get('/hello', function () {\n    return 'Hello, class!';\n});\n```\n\nRun php artisan route:list again and find hello. Use your class preview URL or run php artisan serve locally and visit /hello at the address it prints. In the browser’s Network panel look for status 200, meaning the request succeeded. Try /hellos. With no matching route the server responds with 404. Changing the greeting inside the function changes the message while the URL stays the same.\n\n## Which student did the visitor request?\n\nA route matches an HTTP method and path. A route parameter captures a changing segment. A query parameter such as ?section=A usually filters a collection. Give the route a name so templates do not need to know the literal URL.\n\n```php\nuse App\\Http\\Controllers\\StudentController;\n\nRoute::get('/students/{id}', [StudentController::class, 'show'])\n    ->whereNumber('id')->name('students.show');\n```\n\nGenerate the controller with php artisan make:controller StudentController. Add this method inside the class for a temporary, in-memory example.\n\n```php\npublic function show(string $id) {\n    $names = [7 => 'Mika', 9 => 'Lino'];\n    abort_unless(isset($names[$id]), 404);\n    return view('students.show', ['name' => $names[$id]]);\n}\n```\n\n## Two different failures\n\nA nonnumeric segment fails route matching. A numeric but unknown ID reaches the method and fails the lookup. Both can yield a 404. Until the next lesson, create resources/views/students/show.blade.php with a single escaped name expression, {{ $name }}.\n\n" + im1Walkthroughs[0] + "\n\n## Practice\n\nTry /students/7, /students/8 and /students/new. Predict whether the method runs. Add a separate route for a creation form.\n\n## Check your reasoning\n\n7 yields Mika, 8 reaches the method but has no record, and new fails the numeric constraint. A separate GET route for /students/new can display the form."
        },
        {
          title: "Blade layouts and middleware",
          summary: "Reuse a page shell, escape values and apply one access check to a route group.",
          body: "## Compose a view\n\nPut shared page structure in resources/views/components/layout.blade.php. The slot is where each page supplies its content.\n\n- **Layout** — One shared frame supplies the navigation and outer HTML.\n- **View** — The page fills that frame with the data for one request.\n\n> [!TIP] Imagine changing the school name on every screen. The file where one edit would do that is a good place for the shared header.\n\n```html\n<!doctype html>\n<html lang=\"en\"><head><title>Class records</title></head>\n<body><main>{{ $slot }}</main></body></html>\n```\n\nReplace the student view from the previous lab with this component invocation.\n\n```html\n<x-layout>\n    <h1>{{ $name }}</h1>\n    <a href=\"{{ route('students.show', ['id' => 9]) }}\">View Lino</a>\n</x-layout>\n```\n\n## Decide when a request should continue\n\nBlade escapes the name so angle brackets appear as text. Repeated rows can use @foreach, or @forelse with an empty message. Middleware runs around a request and can stop it before the controller. Once login exists, attach the auth middleware to the directory route group. A policy will later check which individual records the visitor can see.\n\nA controller can also return response()->json(['name' => $name]) for an API client. The same lookup can feed different representations.\n\n" + im1Walkthroughs[1] + "\n\n## Practice\n\nWork in pairs. One person builds a student list with two named links. The other supplies an empty array, then a name containing <b>Mika</b>. Inspect the result.\n\n## Check your reasoning\n\nThe empty list should explain that no students matched. With escaped output the brackets remain visible and the name does not become bold. Both views share one layout."
        }
      ]
    },
    {
      title: "Relational design and Eloquent",
      summary: "Turn a paper roster into related MySQL tables and query them through Laravel.",
      lessons: [
        {
          title: "A roster without repeated facts",
          summary: "Draw an entity diagram and remove update anomalies before creating tables.",
          body: "## When one edit becomes three\n\nImagine three rows containing a student number, student name, course code and course title. If two students take IM1, the title appears twice. Correcting only one copy creates conflicting facts. Removing the last enrollment could also erase every record of the course.\n\n- **Student** — One row answers “Who is this person?” even if the student takes three classes.\n- **Enrollment** — One row answers “Which student joined which class?”\n\n> [!TIP] Try enrolling the same student twice in the same class. A unique pair of IDs should reject that repeat but allow the student to take another class.\n\n## Derive the relations\n\nGive each entity a stable primary key. A foreign key references a row in another table. Model the many-to-many relationship with an enrollment table.\n\n```text\nStudent(id, student_no UNIQUE, name)\nCourse(id, code UNIQUE, title)\nEnrollment(student_id FK, course_id FK, term, grade)\nUNIQUE(student_id, course_id, term)\n```\n\nOne student can have many enrollments. Each enrollment points to one student and one course. For this example a student can take a course once per term.\n\nFirst normal form keeps one value per field. Second normal form removes dependencies on only part of a candidate key. Third normal form removes indirect dependencies such as storing an adviser’s office with every student when the adviser determines the office.\n\n" + im1Walkthroughs[2] + "\n\n## Practice\n\nDraw the three entities with cardinalities. Add a repeat enrollment in another term. Explain where a course title correction belongs.\n\n## Check your reasoning\n\nThe new term makes a different enrollment. A repeated student, course and term violates the uniqueness rule. Edit Course once and all joined records show the correction."
        },
        {
          title: "Migrations and sample data",
          summary: "Translate a diagram into constraints, then generate repeatable practice records.",
          body: "## Connect a practice database\n\nCreate an empty MySQL database for the lab. In your local Laravel environment set DB_CONNECTION to mysql and supply the database name, host, port and credentials privately. In Compose use the database service name from inside the application container. Check php artisan migrate:status against the intended database before applying changes.\n\n- **Migration** — Records a change to the shape of the database, such as adding a column.\n- **Seeder** — Adds example rows so you can try the new structure.\n\n> [!TIP] A successful migration can leave you with an empty table. Check the column names first, then count the rows after seeding.\n\n## Write the change once\n\nGenerate a model and migration with php artisan make:model Student -m. In the migration’s up method, define the students table.\n\n```php\nSchema::create('students', function (Blueprint $table) {\n    $table->id();\n    $table->string('student_no', 20)->unique();\n    $table->string('name', 100);\n    $table->timestamps();\n});\n```\n\nA string preserves leading zeros. In a later migration, an enrollment can use $table->foreignId('student_id')->constrained(). Create the referenced tables first. Run php artisan migrate in the lab.\n\nA factory describes one valid fake record. A seeder chooses a scenario, such as two students in one course and a third without enrollments. Keep the expected counts written down.\n\n" + im1Walkthroughs[3] + "\n\n## Practice\n\nSeed numbers 0017 and 0018. Attempt a second 0017 in the disposable lab and explain which rule rejects it. Inspect the migration history.\n\n## Check your reasoning\n\nThe unique index rejects the duplicate even if a form check is skipped. Storing the value as text preserves both zeros. A completed migration appears as already run."
        },
        {
          title: "SQL, Eloquent and indexes",
          summary: "Compare the rows returned by SQL and Eloquent and explain how an index helps.",
          body: "## Describe the result first\n\nSelection keeps rows satisfying a condition. Projection keeps named columns. A join combines related rows. To list students enrolled in course 4, match the student key and keep only the desired attributes.\n\n- **Filter** — WHERE decides which rows qualify.\n- **Index** — An ordered lookup can help the engine reach those rows without reading every record.\n\n> [!TIP] Compare a search for one school ID with a search for everyone. The same index can help the first query and be unnecessary for the second.\n\n```sql\nSELECT s.student_no, s.name\nFROM students AS s\nJOIN enrollments AS e ON e.student_id = s.id\nWHERE e.course_id = 4 AND e.term = '2026-A';\n```\n\nFor a simple lookup compare SELECT name FROM students WHERE student_no = '0017' with the Eloquent expression below. The model represents a table row and the query builder accumulates conditions.\n\n```php\n$name = Student::where('student_no', '0017')->value('name');\n```\n\n## What does the database read?\n\nStorage engines organize records into pages. An ordered B-tree family index narrows the search and supports ranges. Hash lookup suits exact equality but does not preserve key order. An extra index also costs space and work on writes. Inspect EXPLAIN on a classroom dataset before recommending one.\n\n" + im1Walkthroughs[4] + "\n\n## Practice\n\nProject just student numbers from the join. Predict whether an unenrolled student appears. Change the question to include all students and explain where the course condition goes.\n\n## Check your reasoning\n\nAn inner join excludes unmatched students. Use a LEFT JOIN and keep course and term conditions in ON so unmatched rows survive. Moving those conditions to WHERE would discard them."
        }
      ]
    },
    {
      title: "Authentication and authorization",
      summary: "Separate sign-in, session identity and permission to change a record.",
      lessons: [
        {
          title: "Who may edit this student?",
          summary: "Trace registration and login, then enforce access on an individual record.",
          body: "## Establish identity\n\nUse the class Laravel authentication starter. Registration validates a unique email and stores a password hash through the framework’s hashing facilities. Login verifies the submitted password against that hash. After successful session login regenerate the session ID. On logout invalidate the session and regenerate the CSRF token.\n\n- **Authentication** — A session identifies the signed-in teacher.\n- **Authorization** — A policy decides whether that teacher may change this particular record.\n\n> [!TIP] Try a teacher from another class in your test. A working login alone should never grant access to every roster.\n\nFor a first-party browser app, Sanctum can authenticate stateful API requests through the session cookie. An API route using auth:sanctum can still require a separate permission check.\n\n## Enforce the record rule\n\nSuppose a teacher can update only students assigned to that teacher. Add a teacher_id relationship first. In StudentPolicy define an update rule and check it before saving.\n\n```php\npublic function update(User $user, Student $student): bool {\n    return $user->role === 'teacher'\n        && $student->teacher_id === $user->id;\n}\n```\n\nA gate works well for a broad ability like opening a report. A policy groups decisions for one model. Never accept an elevated role from an ordinary registration form.\n\n" + im1Walkthroughs[5] + "\n\n## Practice\n\nWrite a permission matrix for a guest, the assigned teacher, another teacher and a student. Test the API with JSON responses enabled. Include a request made without using the edit screen.\n\n## Check your reasoning\n\nExpect 401 for a guest and 403 for authenticated users denied by the policy. The assigned teacher can continue to validation. Hiding a button alone cannot enforce this rule."
        }
      ]
    },
    {
      title: "CRUD, forms and validation",
      summary: "Complete a student directory and handle invalid changes safely.",
      lessons: [
        {
          title: "Design a resource controller",
          summary: "Map each screen and data change to an HTTP method and controller action.",
          body: "## A route for each intention\n\nGenerate a resource controller with php artisan make:controller StudentController --resource --model=Student in a fresh exercise, or complete your existing controller. Replace the earlier practice routes with a resource declaration in routes/web.php.\n\n- **Collection** — GET /students asks for a list. POST /students proposes a new entry.\n- **Member** — GET /students/7 asks for one record. PATCH /students/7 proposes a change.\n\n> [!TIP] Read the verb and path together. The same address can run different controller methods.\n\n```php\nRoute::resource('students', StudentController::class)\n    ->middleware('auth');\n```\n\n## Read the route list\n\nGET /students calls index. GET /students/create shows a blank form and POST /students calls store. GET /students/7 calls show. GET /students/7/edit displays the existing values. PUT or PATCH on /students/7 calls update, while DELETE calls destroy.\n\nRoute model binding resolves Student $student for a matching {student} parameter. An unknown key normally gives 404. Authorize the action before disclosing or changing the row. In index, Student::orderBy('name')->paginate(15) limits each page. Render the results and the pagination links in your view.\n\n" + im1Walkthroughs[6] + "\n\n## Practice\n\nPrint the route list and annotate each entry with its action. Predict how many pages a roster of 31 students needs. Test a missing record.\n\n## Check your reasoning\n\nThree pages contain 15, 15 and 1 student. A GET for the edit form reads the record without changing it. The later PATCH performs the change."
        },
        {
          title: "Validate before saving",
          summary: "Preserve input after an error and write only fields that passed validation.",
          body: "## A form is a proposal\n\nCreate a POST form targeting route('students.store'). Include @csrf inside it, a student_no input and a name input. Give each field a label. Use old('name') for the previous value and @error('name') to show a field-specific explanation.\n\n- **Permission** — Check whether this person may submit the change.\n- **Validation** — Check whether the proposed values satisfy the field rules.\n\n> [!TIP] Send a perfectly formatted name as a user without permission. The request should still fail and the stored name should stay the same.\n\n## Accept a small set of fields\n\nInside store, check the create permission before processing the request. This example assumes the authenticated teacher owns new records and a teacher_id foreign key exists.\n\n```php\nGate::authorize('create', Student::class);\n$data = $request->validate([\n    'student_no' => ['required', 'string', 'max:20', 'unique:students'],\n    'name' => ['required', 'string', 'max:100'],\n]);\n$student = new Student();\n$student->student_no = $data['student_no'];\n$student->name = $data['name'];\n$student->teacher_id = $request->user()->id;\n$student->save();\nreturn redirect()->route('students.show', $student);\n```\n\nForm validation normally redirects back with errors. A client requesting JSON should receive a 422 response. The database uniqueness constraint remains important if two requests arrive together.\n\n" + im1Walkthroughs[7] + "\n\n## Practice\n\nSubmit a blank name and then a duplicate number. Check the number of stored records after each attempt. Correct both fields and retry.\n\n## Check your reasoning\n\nNeither invalid attempt adds a record. The corrected submission adds exactly one. The redirect lets the reader refresh the detail screen without resubmitting the form."
        },
        {
          title: "Update, delete and test",
          summary: "Build an edit flow that accepts an unchanged student number and rejects a conflicting one.",
          body: "## Editing the current row\n\nA uniqueness rule must exclude the record being edited. Use the model resolved by Laravel. Never take the excluded ID from a separate form field.\n\n- **Update** — Change the selected row while keeping its identity.\n- **Delete** — Remove the selected record or mark it deleted if the model uses soft deletes.\n\n> [!TIP] Create two test records. After changing one, assert the other is untouched. A test with one row can miss a missing WHERE clause.\n\n```php\nGate::authorize('update', $student);\n$data = $request->validate([\n    'student_no' => ['required', 'max:20',\n        Rule::unique('students')->ignore($student)],\n    'name' => ['required', 'string', 'max:100'],\n]);\n$student->student_no = $data['student_no'];\n$student->name = $data['name'];\n$student->save();\n```\n\nImport Illuminate\\Validation\\Rule. In a POST edit form use @csrf and @method('PATCH'). Use a separate confirmation form for DELETE. In destroy, authorize deletion first and apply your retention rule. For this exercise refuse removal while enrollments exist.\n\n## Verify effects\n\nRun changes on fictional data. Check the stored row after each response. A success banner alone does not prove the intended row changed.\n\n" + im1Walkthroughs[8] + "\n\n## Practice\n\nChange only a name, then try assigning another student’s number. Cancel a deletion. Finally remove an unreferenced disposable test row and reload the list.\n\n## Check your reasoning\n\nThe name changes while the ID stays stable. The duplicate number fails. Canceling sends no delete request. Only the last test reduces the row count."
        }
      ]
    },
    {
      title: "Relationships, middleware and APIs",
      summary: "Connect related models and expose a small, consistent representation.",
      lessons: [
        {
          title: "Follow Eloquent relationships",
          summary: "Choose relationship methods from the direction and cardinality of a connection.",
          body: "## Start with the question\n\nOne student has one profile, many enrollment records and many courses through enrollments. A profile has a unique student_id. Each enrollment references one student and one course.\n\n- **Foreign key** — A column such as student_id stores the ID of the related student.\n- **Relationship** — A model method describes how to look up the related records.\n\n> [!TIP] Read the arrow in both directions. One student can have many enrollments, but each enrollment belongs to one student.\n\n```php\n// Methods on Student\npublic function profile() {\n    return $this->hasOne(Profile::class);\n}\npublic function enrollments() {\n    return $this->hasMany(Enrollment::class);\n}\npublic function courses() {\n    return $this->belongsToMany(Course::class, 'enrollments')\n        ->withPivot('term', 'grade');\n}\n```\n\n## Count database trips\n\nIf you fetch ten students and load each student’s courses inside a loop, you can trigger eleven queries. Student::with('courses')->get() requests related data in advance. Check the query log on the same fixture. If a course repeats across terms, read the term from the intermediate record before interpreting a grade.\n\n" + im1Walkthroughs[9] + "\n\n## Practice\n\nDraw the inverse relationship for Enrollment and Student. List students with the names of their courses. Include a student with none.\n\n## Check your reasoning\n\nEnrollment belongsTo Student. The empty collection should produce an explicit empty state. Eager loading typically reduces this particular list to two queries."
        },
        {
          title: "Middleware and file uploads",
          summary: "Protect a file upload and store its generated path with the correct record.",
          body: "## Follow an upload\n\nA form carrying a file needs multipart/form-data. Authenticate the request and authorize the update. A role-checking middleware may guard a group of routes, but the model policy still decides whether this teacher owns the record.\n\n- **File contents** — The bytes belong in storage with the intended access rules.\n- **File reference** — A database column can hold the path used to find those bytes.\n\n> [!TIP] Plan for the second step to fail. If storage succeeds but saving the row fails, what will remove the orphaned file?\n\n```php\nGate::authorize('update', $student);\n$request->validate([\n    'avatar' => ['required', 'image', 'mimes:jpg,png', 'max:2048'],\n]);\n$path = $request->file('avatar')->store('avatars', 'local');\n$student->avatar_path = $path;\n$student->save();\n```\n\n## Think about failures\n\nAdd a nullable avatar_path column before running this example. Configure the local disk as private for the lab. Serve private files through an authorized action. Do not assume that an original filename identifies a safe file. Database transactions cannot roll back a filesystem write. Plan cleanup if saving fails.\n\n" + im1Walkthroughs[10] + "\n\n## Practice\n\nUsing a synthetic picture, compare an accepted PNG, an oversized file and a request from a different teacher. Decide what happens to an old picture during replacement.\n\n## Check your reasoning\n\nOnly the permitted, valid upload changes the stored path. Keep the old file until the replacement is saved. Clean up an unused replacement after a failed save."
        },
        {
          title: "A first JSON endpoint",
          summary: "Send a predictable student representation to a client and inspect its response.",
          body: "## A second reader for the same data\n\nA Blade view prepares HTML. An API client usually wants structured fields. After installing the course API setup with php artisan install:api, define a route in routes/api.php. Check the generated prefix in route:list.\n\n- **Status** — The HTTP number reports the outcome to the client.\n- **Body** — The JSON fields carry the data a program can display.\n\n> [!TIP] Inspect the raw response. A login page can arrive as HTML, so check the content type before trying to read JSON.\n\n```php\nRoute::get('/students/{student}', function (Student $student) {\n    Gate::authorize('view', $student);\n    return response()->json([\n        'data' => ['id' => $student->id, 'name' => $student->name],\n    ]);\n})->middleware('auth:sanctum');\n```\n\n## Inspect the contract\n\nUse the class client with Accept set to application/json. A successful request to /api/students/7 might return {\"data\":{\"id\":7,\"name\":\"Mika\"}}. An explicit field list keeps internal ownership information out of the response. A resource controller can group similar actions as this API grows.\n\n" + im1Walkthroughs[11] + "\n\n## Practice\n\nCompare the HTML and JSON detail pages for one record. Record the content type, status and name. Repeat with a missing ID while authenticated.\n\n## Check your reasoning\n\nHTML contains presentation markup. JSON has a data object with the same name. A missing record should return 404. Confirm the body is JSON when the client requests it."
        }
      ]
    },
    {
      title: "Serverless release preparation",
      summary: "Plan a production release without depending on permanent application servers.",
      lessons: [
        {
          title: "Design for temporary instances",
          summary: "Identify the application state that must survive a new deployment.",
          body: "## Imagine the next request runs elsewhere\n\nIn a serverless Laravel deployment, two consecutive requests may run on different instances. A file written to one instance may be unavailable to the next. Store durable uploads in managed object storage, application records in managed MySQL and shared sessions in a persistent service.\n\n- **Instance** — One running copy of your code handles a request.\n- **Persistent storage** — A shared service keeps records available to the next copy.\n\n> [!TIP] Draw two server boxes. If a file exists only inside the first box, explain how the second box would serve it.\n\n## Make a release checklist\n\nFor a Laravel Vapor practice plan, map the application to a staging environment and document the region, database connection, storage disk and queue. Use the host’s protected environment settings for secrets. Keep APP_DEBUG off outside local development. Keep the application key stable between releases. Build frontend assets before publishing the package.\n\nImagine Mika uploads an avatar on request A and a second instance handles request B. The database should hold the object key. Request B checks the reader’s permissions before returning access to that object.\n\n" + im1Walkthroughs[12] + "\n\n## Practice\n\nDraw a diagram showing the request handler, session store, MySQL and object storage. Mark which data would disappear if you kept it only in a temporary folder.\n\n## Check your reasoning\n\nThe uploaded picture and file-backed session would be unreliable. Replacing a handler should leave the database and object store intact. Test this on a class staging environment with synthetic data."
        },
        {
          title: "Rehearse a migration and rollback",
          summary: "Plan a database change that keeps the previous application release usable.",
          body: "## Add before removing\n\nSuppose a new release displays a preferred name. An older application still reads name. First add a nullable preferred_name column. Both versions can work with that schema.\n\n- **Compatible change** — Add a field that old code can safely ignore.\n- **Backfill** — Populate existing rows after the new field exists.\n\n> [!TIP] Test a student created before the change. A newly created student alone cannot show whether an empty preferred name falls back correctly.\n\n```php\nSchema::table('students', function (Blueprint $table) {\n    $table->string('preferred_name', 100)->nullable();\n});\n```\n\n## Rehearse the order\n\nCreate a restorable backup of the practice dataset and verify restoration separately. Inspect pending migrations. Run the additive migration once through the hosting platform’s release process. Deploy code that falls back to name when preferred_name is null. Verify sign-in, create, read and an authorized update. Watch errors and connection counts.\n\nIf release checks fail, return to the previous application artifact while keeping the compatible column. A destructive schema rollback could discard newly entered names.\n\n" + im1Walkthroughs[13] + "\n\n## Practice\n\nWrite a release log with the expected result of each step. Include an older row without a preferred name and a new row with one.\n\n## Check your reasoning\n\nBoth records should remain readable on both versions. The newer interface displays the preferred value when present. A rollback is credible only if you have tested the old version against the expanded schema."
        }
      ]
    },
    {
      title: "Final project and presentation",
      summary: "Demonstrate a working student system and defend its design.",
      lessons: [
        {
          title: "Defend your student management system",
          summary: "Show the complete lifecycle of one fictional student record and explain a design decision.",
          body: "## Build a demonstration with a question\n\nCan a teacher correct one record without exposing another class? Begin with an entity diagram. Predict the response before each step. Sign in as the assigned teacher, submit a duplicate number, correct it, then display the new record. Show the associated course and term. Demonstrate that another teacher cannot edit it.\n\n- **Claim** — State one rule, such as “Only a class teacher can edit this roster.”\n- **Evidence** — Show the allowed change and a rejected attempt on the same record.\n\n> [!TIP] Record the starting value. After the rejected attempt, reload from storage so the audience can verify the value stayed put.\n\n## Prepare evidence\n\nBring the route list, migration history, validation tests, a diagram of serverless services and a known-good release identifier. Use a small fictional dataset that the audience can follow. If the network fails, use saved evidence and clearly distinguish it from a live result.\n\nExplain one trade-off. For example, keeping enrollments prevents accidental loss of grade history but requires a separate archive workflow. Support the decision with the foreign-key rule and a test.\n\n" + im1Walkthroughs[14] + "\n\n## Practice\n\nExchange projects with another team. Ask them to predict one failed action and identify the exact layer responsible. Revise the demonstration using their feedback.\n\n## Check your reasoning\n\nA strong defense connects each claim to an observation. Show the rejected request, unchanged row and policy or constraint responsible. End with a limitation and the next test you would run."
        }
      ]
    }
  ]
};
