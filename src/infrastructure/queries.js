export const questions = {
  levels: "select level,count(*) as count from logs group by level",
  total: "select count(*) as count from logs",
  errors:
    "select * from logs where lower(level)='error' order by time desc limit 20",
};
