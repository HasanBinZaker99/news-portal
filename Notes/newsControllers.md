## Topic 1

get_all_news

MongoDB aggregation query retrieves the latest five active news articles from each category and organizes them into separate arrays.

Suppose your news website has the following articles in MongoDB.
Category Active articles Articles returned
Sports 100 5
Technology 50 5
Politics 30 5
Entertainment 20 5
Education 3 3
Total 203 23
This is useful for displaying different news sections on your homepage.

aggregate()
const category_news = await newsModel.aggregate([
// Stage 1
// Stage 2
// Stage 3
// Stage 4
])

- category_news stores the final result.
- await waits for MongoDB to complete the query.
- newsModel represents your news collection through Mongoose.
- aggregate() processes documents through multiple stages.
- [] contains the aggregation pipeline.
  Each stage receives the output of the previous stage.

$sort: -1 means descending order, newest first.
1 means ascending order, oldest first.

$match works like a filter condition. It selects only documents whose status is active.

$group:
_id: "$category"
This tells MongoDB to create a separate group for each unique category.

$push collects each matching article into an array called news inside its respective category. ush collects the data from database like title slug etc and put it in news array.

$project is a predefined MongoDB aggregation stage. It is like a MongoDB keyword. Its purpose is to control the structure of the final output.
Before $project
{
\_id: "Sports",
news: [...]
}
After $project
{
category: "Sports",
news: [...]
}
MongoDB copies the category value into a new field called category and excludes the group's \_id.

$slice extracts the first five elements from each news array.
