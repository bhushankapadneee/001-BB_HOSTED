export type UpcomingEvent = {
  id:number; title:string; short_description:string; full_description?:string; cover_image:string|null;
  start_date:string; end_date:string|null; start_time:string|null; end_time:string|null; duration_label:string;
  venue_name:string; full_address:string; city:string; state:string; registration_url:string; ticket_label:string; event_type:string; publish_status:"Draft"|"Published"; is_featured:number;
};
export type SuccessfulEvent = {
  id:number; title:string; short_description:string; main_image:string|null; event_date:string; venue_name:string; city:string; state:string; event_type:string; category:string; is_featured:number; gallery:{src:string;alt:string}[];
};
export type JobOpening = {
  id:number; title:string; department:string; employment_type:string; location:string; experience_requirement:string; short_summary:string; full_description?:string; required_skills?:string; number_of_openings?:number|null; application_url:string; application_deadline:string|null; opening_status:"Open"|"Closed"|"Draft"; is_featured:number;
};
export function formatContentDate(value:string,end?:string|null){const formatter=new Intl.DateTimeFormat("en-IN",{day:"numeric",month:"short",year:"numeric"});const first=formatter.format(new Date(`${value}T00:00:00`));return end&&end!==value?`${first} – ${formatter.format(new Date(`${end}T00:00:00`))}`:first;}
