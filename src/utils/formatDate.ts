// This setup defines the sort of schema for the formatted date
// The timezone has to be UTC because of where building happens. The time thing is
// generated in UTC and then translated into whatever time zone the build machine
// is in so it's easier to just keep it in UTC (from what I understand)
const dateOptions: Intl.DateTimeFormatOptions = {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC"
};

// this here function is used to properly format dates
// https://petermorgan.dev/blog/format-blog-post-dates-astro/
export default function formatDate(dateProp:Date|string) {
  // we need to make a new date here bc markdown hands this function a string...
  return new Date(dateProp).toLocaleDateString("en-US", dateOptions);
}
