// Lesson content for the Topics hub. Each section may carry a runnable example (code).
var LESSONS = {

intro: {
 title: 'Start here: what SQL is',
 intro: 'SQL is the language you use to talk to a database: you ask it for data, and you tell it to change data. This page gives you the big picture before the topics.',
 secs: [
  {h: 'Database, table, row, column',
   html: '<p>A <b>database</b> is a set of <b>tables</b>. A table looks like a spreadsheet:</p><ul><li>Each <b>row</b> is one thing: one lead, one campaign, one opportunity.</li><li>Each <b>column</b> is one fact about that thing: its country, its status, its value.</li></ul><p>In this tool you have three tables: <code>leads</code>, <code>campaigns</code> and <code>opportunities</code>. Open them in the Data panel on the Today tab, or right-click a table name to see its schema.</p>'},
  {h: 'Your first query',
   html: '<p>Read a query like an English sentence: <i>select these columns from this table</i>.</p>',
   code: 'SELECT country, status\nFROM leads;'},
  {h: 'Three families of commands',
   html: '<table class="lt"><tr><th>Family</th><th>Commands</th><th>What changes</th></tr><tr><td>Read</td><td><code>SELECT</code></td><td>Nothing. You only look.</td></tr><tr><td>Change data (DML)</td><td><code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code></td><td>The rows inside a table.</td></tr><tr><td>Change tables (DDL)</td><td><code>CREATE</code>, <code>ALTER</code>, <code>DROP</code></td><td>The table itself: its columns, or the whole table.</td></tr></table><p>A quick way to tell them apart: if the command can take a <code>WHERE</code>, it works on rows.</p>'},
  {h: 'The order you write a query in',
   html: '<p>The parts of a query always come in this order. You can skip parts, but never swap them.</p><p class="flow"><span>SELECT</span>→<span>FROM</span>→<span>WHERE</span>→<span>GROUP BY</span>→<span>HAVING</span>→<span>ORDER BY</span>→<span>LIMIT</span></p><p>A memory trick: <b>S</b>ome <b>F</b>riends <b>W</b>ant <b>G</b>ood <b>H</b>ot <b>O</b>ranges <b>L</b>ater.</p>',
   code: "SELECT country, estimated_value\nFROM leads\nWHERE status = 'MQL'\nORDER BY estimated_value DESC\nLIMIT 3;"},
  {h: 'Writing style',
   html: '<ul><li>SQL does not care about capital letters. Most people write keywords in capitals (<code>SELECT</code>) and names in lower case (<code>leads</code>), so you can see the difference at a glance.</li><li>End each statement with <code>;</code>. It matters as soon as you have more than one statement.</li><li><code>--</code> starts a comment: SQL ignores the rest of the line.</li></ul>',
   code: '-- every lead, all columns\nSELECT * FROM leads;'},
  {h: 'Dialects: SQLite here, SQL Server in many courses',
   html: '<p>Every database speaks SQL with a slight accent. About 90% is the same everywhere. This tool runs <b>SQLite</b>; many courses use <b>SQL Server</b>. The differences you will meet first:</p><table class="lt"><tr><th>SQLite</th><th>SQL Server</th></tr><tr><td><code>… LIMIT 3</code></td><td><code>SELECT TOP 3 …</code></td></tr><tr><td><code>DELETE FROM t;</code></td><td><code>TRUNCATE TABLE t;</code></td></tr><tr><td><code>strftime(\'%m\', d)</code></td><td><code>MONTH(d)</code></td></tr><tr><td>Accepts almost any value in any column type</td><td>Strict about types</td></tr></table>'}
 ]
},

select: {
 title: 'SELECT basics',
 intro: 'SELECT is how you read data. It never changes anything, so you can experiment freely.',
 secs: [
  {h: 'Pick columns',
   html: '<p>List the columns you want after <code>SELECT</code>, separated by commas, and name the table after <code>FROM</code>. The result shows the columns in the order you wrote them.</p>',
   code: 'SELECT id, country, status\nFROM leads;'},
  {h: 'All columns with *',
   html: '<p><code>*</code> means every column. Handy for a first look at a table; in real reports, list the columns you need.</p>',
   code: 'SELECT * FROM campaigns;'},
  {h: 'Rename a column with AS',
   html: '<p><code>AS</code> gives a column a new name <b>in the result only</b>. The table itself does not change.</p>',
   code: 'SELECT id, estimated_value AS value\nFROM leads;'},
  {h: 'Calculated and fixed columns',
   html: '<p>A column in SELECT can be a calculation or a fixed value. It appears in the result and is never saved.</p>',
   code: "SELECT id,\n       estimated_value,\n       estimated_value * 0.2 AS expected_profit,\n       'inbound' AS lead_type\nFROM leads;"},
  {h: 'Remove duplicates with DISTINCT',
   html: '<p><code>DISTINCT</code> goes right after SELECT and shows each different value once. Here 15 leads become 6 countries.</p>',
   code: 'SELECT DISTINCT country\nFROM leads;'},
  {h: 'Common mistakes',
   html: '<ul><li><b>Missing comma</b> between columns: <code>SELECT id country</code>. SQL reads <code>country</code> as a new name for <code>id</code>.</li><li><b>Extra comma</b> before FROM: <code>SELECT id, country, FROM leads</code> is an error.</li><li>An error with <code>near "x"</code>: look at what comes <b>right before</b> x.</li></ul>'}
 ]
},

where: {
 title: 'WHERE and conditions',
 intro: 'WHERE keeps only the rows that match a condition. It is the part of SQL you will write most.',
 secs: [
  {h: 'One condition',
   html: '<p>Put <code>WHERE</code> after FROM. Text and dates go in single quotes; numbers do not.</p>',
   code: "SELECT * FROM leads\nWHERE status = 'MQL';"},
  {h: 'Comparison operators',
   html: '<table class="lt"><tr><th>Operator</th><th>Means</th><th>Example</th></tr><tr><td><code>=</code></td><td>equal</td><td><code>country = \'Spain\'</code></td></tr><tr><td><code>!=</code> or <code>&lt;&gt;</code></td><td>not equal</td><td><code>country != \'Spain\'</code></td></tr><tr><td><code>&gt;</code> <code>&lt;</code></td><td>greater / less than</td><td><code>estimated_value &gt; 50000</code></td></tr><tr><td><code>&gt;=</code> <code>&lt;=</code></td><td>or equal</td><td><code>created_date &gt;= \'2026-11-01\'</code></td></tr></table>',
   code: 'SELECT id, estimated_value FROM leads\nWHERE estimated_value >= 50000;'},
  {h: 'AND, OR, NOT',
   html: '<ul><li><code>AND</code>: both conditions must be true.</li><li><code>OR</code>: one is enough.</li><li><code>NOT</code>: the opposite.</li></ul><p>Each condition after AND or OR must be complete: column, operator, value. <code>source = \'LinkedIn\' OR \'Bing Ads\'</code> is wrong; write <code>source = \'LinkedIn\' OR source = \'Bing Ads\'</code>.</p>',
   code: "SELECT * FROM leads\nWHERE source = 'Google Ads' AND country = 'USA';"},
  {h: 'Brackets when you mix AND and OR',
   html: '<p>AND is evaluated before OR. Use brackets to say what you mean: here, MQL leads from either Spain or Sweden.</p>',
   code: "SELECT * FROM leads\nWHERE status = 'MQL'\n  AND (country = 'Spain' OR country = 'Sweden');"},
  {h: 'IN: one of a list',
   html: '<p><code>IN</code> is a short way to write several ORs on one column.</p>',
   code: "SELECT * FROM leads\nWHERE source IN ('LinkedIn', 'Bing Ads');"},
  {h: 'NULL: no value',
   html: '<p><code>NULL</code> means the value is missing or unknown. It is not zero and not empty text. You can never compare it with <code>=</code>; use <code>IS NULL</code> or <code>IS NOT NULL</code>.</p>',
   code: 'SELECT id, status FROM leads\nWHERE first_response_date IS NULL;'},
  {h: 'Common mistakes',
   html: '<ul><li><code>= NULL</code> returns nothing, with no error. Use <code>IS NULL</code>.</li><li><code>\'NULL\'</code> in quotes is the word N-U-L-L, not a missing value.</li><li>Dates without quotes: <code>2026-11-01</code> is the sum 2026 − 11 − 1 = 2014.</li></ul>'}
 ]
},

order: {
 title: 'Sorting and LIMIT',
 intro: 'ORDER BY sorts the result; LIMIT keeps only the first rows. Together they answer "top 5" questions.',
 secs: [
  {h: 'ORDER BY',
   html: '<p>Ascending (smallest first, A to Z, oldest first) is the default. Add <code>DESC</code> for the reverse.</p>',
   code: 'SELECT id, estimated_value FROM leads\nORDER BY estimated_value DESC;'},
  {h: 'Sort by more than one column',
   html: '<p>Separate columns with a comma. The second column only decides between rows that tie on the first.</p>',
   code: 'SELECT country, id, estimated_value FROM leads\nORDER BY country, estimated_value DESC;'},
  {h: 'LIMIT',
   html: '<p><code>LIMIT</code> comes last. Sort first, then cut: that is how you get the top or bottom rows.</p>',
   code: 'SELECT id, country, estimated_value FROM leads\nORDER BY estimated_value DESC\nLIMIT 3;'},
  {h: 'With WHERE',
   html: '<p>The order is always WHERE, then ORDER BY, then LIMIT.</p>',
   code: "SELECT id, estimated_value FROM leads\nWHERE status = 'MQL'\nORDER BY estimated_value DESC\nLIMIT 2;"},
  {h: 'Where NULL goes',
   html: '<p>SQLite treats NULL as smaller than any value: it comes first with ascending order and last with DESC. Other databases may differ.</p>',
   code: "SELECT id, estimated_value FROM leads\nWHERE country = 'Germany'\nORDER BY estimated_value DESC;"},
  {h: 'TOP in SQL Server',
   html: '<p>In SQL Server the same idea is written <code>SELECT TOP 3 …</code> right after SELECT. SQLite does not know TOP.</p>'}
 ]
},

dml: {
 title: 'Changing data: INSERT, UPDATE, DELETE',
 intro: 'These three commands change the rows inside a table. In this tool every run starts from fresh tables, so you cannot break anything.',
 secs: [
  {h: 'INSERT adds rows',
   html: '<p>Name the columns, then give the values in the same order. Columns you leave out become NULL (or their DEFAULT).</p>',
   code: "INSERT INTO leads (id, country, status)\nVALUES (16, 'Norway', 'MAL');\n\nSELECT * FROM leads WHERE id = 16;"},
  {h: 'Several rows at once',
   html: '<p>Separate each row\'s brackets with a comma.</p>',
   code: "INSERT INTO campaigns (id, campaign_name, channel)\nVALUES (8, 'Webinar Jan', 'Event'),\n       (9, 'Retargeting', 'Google Ads');\n\nSELECT * FROM campaigns;"},
  {h: 'UPDATE changes values in existing rows',
   html: '<p><code>SET</code> chooses the columns; <code>WHERE</code> chooses the rows. Change several columns with commas.</p>',
   code: "UPDATE leads\nSET status = 'SAL', first_response_date = '2026-12-24'\nWHERE id = 3;\n\nSELECT * FROM leads WHERE id = 3;"},
  {h: 'Update with a calculation',
   html: '<p>Use the column on both sides: new value = old value × 1.1 raises it by 10%.</p>',
   code: "UPDATE leads\nSET estimated_value = estimated_value * 1.1\nWHERE source = 'Google Ads';\n\nSELECT id, source, estimated_value FROM leads;"},
  {h: 'DELETE removes whole rows',
   html: '<p>DELETE removes complete rows. To empty one cell instead, use <code>UPDATE … SET column = NULL</code>.</p>',
   code: "DELETE FROM leads\nWHERE status = 'MAL';\n\nSELECT id, status FROM leads;"},
  {h: 'The golden rule: WHERE',
   html: '<p>Without WHERE, UPDATE and DELETE hit <b>every row</b>. A safe habit: write a <code>SELECT</code> with the same WHERE first, check the rows, then swap SELECT for UPDATE or DELETE.</p><table class="lt"><tr><th>You want to</th><th>Use</th></tr><tr><td>Add a new row</td><td><code>INSERT</code></td></tr><tr><td>Change a row that exists</td><td><code>UPDATE</code></td></tr><tr><td>Remove rows</td><td><code>DELETE</code></td></tr><tr><td>Empty a whole table (SQL Server)</td><td><code>TRUNCATE TABLE</code>; in SQLite <code>DELETE FROM t;</code></td></tr></table>'}
 ]
},

ddl: {
 title: 'Tables and constraints: CREATE, ALTER, DROP',
 intro: 'These commands change the table itself. As an analyst you will mostly read tables, but you need to understand how they are built.',
 secs: [
  {h: 'CREATE TABLE',
   html: '<p>Each column gets a name and a data type. A new table is empty until you INSERT rows.</p>',
   code: "CREATE TABLE persons (\n  id INT PRIMARY KEY,\n  person_name VARCHAR(50) NOT NULL,\n  birth_date DATE,\n  phone VARCHAR(20)\n);\n\nSELECT * FROM persons;"},
  {h: 'Data types',
   html: '<table class="lt"><tr><th>Type</th><th>Holds</th><th>Example</th></tr><tr><td><code>INT</code></td><td>whole numbers</td><td>id, counts</td></tr><tr><td><code>DECIMAL(10, 2)</code></td><td>exact numbers with decimals: 10 digits, 2 after the point</td><td>money</td></tr><tr><td><code>VARCHAR(n)</code></td><td>text up to n characters</td><td>names, countries, phone numbers</td></tr><tr><td><code>DATE</code></td><td>a date written \'YYYY-MM-DD\'</td><td>\'2026-12-24\'</td></tr><tr><td><code>DATETIME</code></td><td>date and time</td><td>response times</td></tr><tr><td><code>BOOLEAN</code></td><td>yes/no; SQLite stores 1 or 0</td><td>is_on</td></tr></table><p>Phone numbers are text: you never do maths with them, and a leading 0 or + would be lost in a number.</p>'},
  {h: 'Constraints: rules that protect the data',
   html: '<table class="lt"><tr><th>Constraint</th><th>Stops</th></tr><tr><td><code>NOT NULL</code></td><td>an empty value</td></tr><tr><td><code>UNIQUE</code></td><td>duplicates</td></tr><tr><td><code>PRIMARY KEY</code></td><td>both: each row gets a unique, never-empty id</td></tr><tr><td><code>FOREIGN KEY</code></td><td>pointing at a row that does not exist in another table</td></tr><tr><td><code>CHECK (…)</code></td><td>values that break a condition, like a negative budget</td></tr><tr><td><code>DEFAULT x</code></td><td>(fills in x when no value is given)</td></tr></table><p>You can also name a constraint at the end of the list: <code>CONSTRAINT pk_persons PRIMARY KEY (id)</code>.</p>',
   code: "CREATE TABLE practice (\n  id INT PRIMARY KEY,\n  name VARCHAR(100) NOT NULL UNIQUE,\n  budget DECIMAL(10, 2) CHECK (budget > 0),\n  is_on BOOLEAN DEFAULT 1\n);\nINSERT INTO practice (id, name, budget) VALUES (1, 'Test', 500);\nSELECT * FROM practice;"},
  {h: 'ALTER TABLE: add, remove or rename a column',
   html: '<p>SQLite takes one change per ALTER statement. SQL Server can add several columns separated by commas.</p>',
   code: "ALTER TABLE campaigns ADD owner VARCHAR(100);\nALTER TABLE campaigns DROP COLUMN is_on;\nALTER TABLE campaigns RENAME COLUMN budget TO budget_sek;\n\nSELECT * FROM campaigns;"},
  {h: 'NOT NULL on a new column needs DEFAULT',
   html: '<p>When you add a column, the rows already in the table have no value for it. If the column is NOT NULL, tell the database what to put there.</p>',
   code: "ALTER TABLE campaigns\nADD region VARCHAR(50) NOT NULL DEFAULT 'Sweden';\n\nSELECT campaign_name, region FROM campaigns;"},
  {h: 'DROP TABLE and CREATE TABLE AS',
   html: '<p><code>DROP TABLE</code> deletes the table and all its data, with no undo. <code>CREATE TABLE … AS SELECT</code> saves the result of a query as a new table, which is handy for a working copy.</p>',
   code: "CREATE TABLE germany_leads AS\nSELECT * FROM leads WHERE country = 'Germany';\n\nSELECT * FROM germany_leads;"}
 ]
},

filter: {
 title: 'Advanced filtering: BETWEEN, LIKE, NOT IN',
 intro: 'Shortcuts for conditions you would otherwise write with several ANDs and ORs.',
 secs: [
  {h: 'BETWEEN',
   html: '<p><code>BETWEEN a AND b</code> includes both ends. It works for numbers and for dates.</p>',
   code: 'SELECT id, estimated_value FROM leads\nWHERE estimated_value BETWEEN 30000 AND 60000;'},
  {h: 'BETWEEN with dates',
   html: '<p>A whole month: from the first day to the last.</p>',
   code: "SELECT id, created_date FROM leads\nWHERE created_date BETWEEN '2026-10-01' AND '2026-10-31';"},
  {h: 'LIKE: search inside text',
   html: '<table class="lt"><tr><th>Pattern</th><th>Matches</th></tr><tr><td><code>\'S%\'</code></td><td>starts with S</td></tr><tr><td><code>\'%Ads\'</code></td><td>ends with Ads</td></tr><tr><td><code>\'%Ads%\'</code></td><td>contains Ads anywhere</td></tr><tr><td><code>\'_SA\'</code></td><td>exactly one character, then SA</td></tr></table><p><code>%</code> is any number of characters; <code>_</code> is exactly one.</p>',
   code: "SELECT id, source FROM leads\nWHERE source LIKE '%Ads%';"},
  {h: 'NOT IN and NOT LIKE',
   html: '<p>Put NOT in front to flip the match.</p>',
   code: "SELECT id, status FROM leads\nWHERE status NOT IN ('MAL', 'Converted');"},
  {h: 'Combine them',
   html: '<p>Everything you know from WHERE still works around these.</p>',
   code: "SELECT id, stage, amount FROM opportunities\nWHERE stage NOT LIKE 'Closed%'\n  AND amount BETWEEN 40000 AND 90000;"}
 ]
},

agg: {
 title: 'Aggregation and GROUP BY',
 intro: 'Aggregation turns many rows into one number: a count, a total, an average. GROUP BY does it once per group. This is what dashboards are made of.',
 secs: [
  {h: 'Aggregate functions',
   html: '<table class="lt"><tr><th>Function</th><th>Gives</th></tr><tr><td><code>COUNT(*)</code></td><td>number of rows</td></tr><tr><td><code>COUNT(column)</code></td><td>number of rows where the column is not NULL</td></tr><tr><td><code>SUM(column)</code></td><td>total</td></tr><tr><td><code>AVG(column)</code></td><td>average (NULLs are ignored)</td></tr><tr><td><code>MIN</code> / <code>MAX</code></td><td>smallest / largest</td></tr></table>',
   code: 'SELECT COUNT(*) AS leads,\n       COUNT(first_response_date) AS replied,\n       SUM(estimated_value) AS total_value,\n       MAX(estimated_value) AS biggest\nFROM leads;'},
  {h: 'GROUP BY: one result per group',
   html: '<p>GROUP BY splits the rows into groups and runs the functions once per group.</p>',
   code: 'SELECT country, COUNT(*) AS leads\nFROM leads\nGROUP BY country;'},
  {h: 'The GROUP BY rule',
   html: '<p>Every column in SELECT must either be <b>inside an aggregate function</b> or <b>listed in GROUP BY</b>. If you select <code>country</code> and <code>source</code> next to <code>COUNT(*)</code>, group by both.</p>',
   code: 'SELECT country, source, COUNT(*) AS leads\nFROM leads\nGROUP BY country, source;'},
  {h: 'HAVING: a condition on groups',
   html: '<p><code>WHERE</code> filters rows <b>before</b> grouping; <code>HAVING</code> filters groups <b>after</b>. You cannot use COUNT or SUM inside WHERE.</p>',
   code: 'SELECT country, COUNT(*) AS leads\nFROM leads\nGROUP BY country\nHAVING COUNT(*) > 2;'},
  {h: 'WHERE and HAVING together',
   html: '<p>Here WHERE keeps only MQL and SAL leads, GROUP BY counts them per country, and HAVING drops countries with just one.</p>',
   code: "SELECT country, COUNT(*) AS active_leads\nFROM leads\nWHERE status IN ('MQL', 'SAL')\nGROUP BY country\nHAVING COUNT(*) > 1;"},
  {h: 'A real report: pipeline by stage',
   html: '<p>Sort the groups like any other result.</p>',
   code: 'SELECT stage, COUNT(*) AS deals, SUM(amount) AS pipeline\nFROM opportunities\nGROUP BY stage\nORDER BY pipeline DESC;'}
 ]
},

join: {
 title: 'Joining tables',
 intro: 'Real questions need more than one table: which campaign brought this lead, how much pipeline came from LinkedIn. JOIN puts tables side by side.',
 secs: [
  {h: 'Keys connect tables',
   html: '<p>Each table has a <b>primary key</b> (<code>id</code>). Another table stores that id to point at a row: <code>leads.campaign_id</code> points at <code>campaigns.id</code>, and <code>opportunities.lead_id</code> points at <code>leads.id</code>. That pointing column is a <b>foreign key</b>.</p><p class="flow"><span>campaigns.id</span>←<span>leads.campaign_id</span> · <span>leads.id</span>←<span>opportunities.lead_id</span></p>'},
  {h: 'INNER JOIN',
   html: '<p><code>JOIN … ON</code> matches rows where the keys are equal. Short names after the tables (<code>l</code>, <code>c</code>) save typing, and <code>l.id</code> says which table a column comes from. Rows without a match disappear: leads with no campaign are not in this result.</p>',
   code: 'SELECT l.id, l.country, c.campaign_name\nFROM leads l\nJOIN campaigns c ON l.campaign_id = c.id;'},
  {h: 'LEFT JOIN keeps every row of the first table',
   html: '<p>With LEFT JOIN, leads without a campaign stay in the result, with NULL in the campaign columns.</p>',
   code: 'SELECT l.id, l.country, c.campaign_name\nFROM leads l\nLEFT JOIN campaigns c ON l.campaign_id = c.id;'},
  {h: 'Find what is missing',
   html: '<p>LEFT JOIN, then keep the rows where the other side is NULL: campaigns that brought no leads.</p>',
   code: 'SELECT c.campaign_name\nFROM campaigns c\nLEFT JOIN leads l ON l.campaign_id = c.id\nWHERE l.id IS NULL;'},
  {h: 'JOIN plus GROUP BY',
   html: '<p>Pipeline by lead source: join opportunities to their leads, then group.</p>',
   code: 'SELECT l.source, COUNT(*) AS deals, SUM(o.amount) AS pipeline\nFROM opportunities o\nJOIN leads l ON o.lead_id = l.id\nGROUP BY l.source\nORDER BY pipeline DESC;'},
  {h: 'Three tables',
   html: '<p>Add one JOIN per table. Here: opportunity, its lead, and the lead\'s campaign.</p>',
   code: 'SELECT o.id, o.stage, o.amount, l.country, c.campaign_name\nFROM opportunities o\nJOIN leads l ON o.lead_id = l.id\nLEFT JOIN campaigns c ON l.campaign_id = c.id;'}
 ]
},

case: {
 title: 'CASE WHEN',
 intro: 'CASE is SQL\'s IF: it gives each row a label based on conditions, like an IF formula in a spreadsheet.',
 secs: [
  {h: 'The shape',
   html: '<p><code>CASE WHEN condition THEN value … ELSE value END</code>, usually with <code>AS</code> to name the new column.</p>',
   code: "SELECT id, first_response_date,\n  CASE WHEN first_response_date IS NOT NULL THEN 'Yes'\n       ELSE 'No'\n  END AS responded\nFROM leads;"},
  {h: 'Several conditions: order matters',
   html: '<p>CASE stops at the first condition that is true. Put the strictest first: if Medium (≥ 40000) came before Big (≥ 80000), every big lead would be labelled Medium.</p>',
   code: "SELECT id, estimated_value,\n  CASE WHEN estimated_value IS NULL THEN 'Unknown'\n       WHEN estimated_value >= 80000 THEN 'Big'\n       WHEN estimated_value >= 40000 THEN 'Medium'\n       ELSE 'Small'\n  END AS size\nFROM leads;"},
  {h: 'Without ELSE',
   html: '<p>If no condition is true and there is no ELSE, the result is NULL.</p>'},
  {h: 'Group by a CASE',
   html: '<p>Label the rows, then count each label. This is how you get "replied vs not replied" in one query.</p>',
   code: "SELECT CASE WHEN first_response_date IS NOT NULL THEN 'Replied'\n            ELSE 'Waiting' END AS reply_status,\n       COUNT(*) AS leads\nFROM leads\nGROUP BY reply_status;"},
  {h: 'Count with conditions',
   html: '<p>SUM of a CASE that gives 1 or 0 counts only the rows you care about, side by side in one row.</p>',
   code: "SELECT COUNT(*) AS total,\n       SUM(CASE WHEN stage = 'Closed Won' THEN 1 ELSE 0 END) AS won,\n       SUM(CASE WHEN stage = 'Closed Lost' THEN 1 ELSE 0 END) AS lost\nFROM opportunities;"}
 ]
},

dates: {
 title: 'Dates',
 intro: 'Monthly reports, year-on-year, response times: they all need dates. SQLite keeps dates as text like \'2026-12-24\' and has a few functions to work with them.',
 secs: [
  {h: 'Always YYYY-MM-DD',
   html: '<p>Write dates as <code>\'2026-12-24\'</code>, in quotes. In this format, text order is date order, so <code>&gt;=</code>, <code>BETWEEN</code> and <code>ORDER BY</code> all work.</p>',
   code: "SELECT id, created_date FROM leads\nWHERE created_date >= '2026-11-01'\nORDER BY created_date;"},
  {h: 'Parts of a date: strftime',
   html: '<table class="lt"><tr><th>Code</th><th>Gives</th><th>SQL Server</th></tr><tr><td><code>%Y</code></td><td>year, 2026</td><td><code>YEAR(d)</code></td></tr><tr><td><code>%m</code></td><td>month, 09</td><td><code>MONTH(d)</code></td></tr><tr><td><code>%d</code></td><td>day, 24</td><td><code>DAY(d)</code></td></tr><tr><td><code>%Y-%m</code></td><td>year and month, 2026-09</td><td><code>FORMAT(d, \'yyyy-MM\')</code></td></tr></table>',
   code: "SELECT id, created_date,\n       strftime('%Y', created_date) AS year,\n       strftime('%m', created_date) AS month\nFROM leads;"},
  {h: 'Count per month',
   html: '<p>Group by the year-and-month text.</p>',
   code: "SELECT strftime('%Y-%m', created_date) AS month, COUNT(*) AS leads\nFROM leads\nGROUP BY month\nORDER BY month;"},
  {h: 'Days between two dates',
   html: '<p><code>julianday()</code> turns a date into a day number; subtract two of them to get the days in between. SQL Server uses <code>DATEDIFF(day, d1, d2)</code>.</p>',
   code: 'SELECT id, created_date, first_response_date,\n       julianday(first_response_date) - julianday(created_date) AS days_to_reply\nFROM leads\nWHERE first_response_date IS NOT NULL;'},
  {h: 'Average response time',
   html: '<p>Wrap the difference in AVG, and ROUND it for a report.</p>',
   code: 'SELECT ROUND(AVG(julianday(first_response_date) - julianday(created_date)), 1) AS avg_days\nFROM leads\nWHERE first_response_date IS NOT NULL;'},
  {h: 'Today and date maths',
   html: "<p><code>date('now')</code> is today. <code>date('now', '-30 days')</code> is 30 days ago, handy for \"last 30 days\" reports.</p>",
   code: "SELECT date('now') AS today,\n       date('now', '-30 days') AS thirty_days_ago;"}
 ]
}

};
