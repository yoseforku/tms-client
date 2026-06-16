import { Temporal } from "@js-temporal/polyfill";

export interface Course {
readonly id: string;
title: string;
capacity: number;
startDate?: Temporal.PlainDate;
}

export type CourseStatus =
| { status: "DRAFT"; createdBy: string; createdAt: Temporal.Instant }
| { status: "PUBLISHED"; publishedAt: Temporal.Instant; syllabus: string }
| {status: "ACTIVE";enrolledCount: number;startDate: Temporal.PlainDate;}
| {status: "ARCHIVED";archivedAt: Temporal.Instant;finalEnrollmentCount: number;}
| { status: "CANCELLED"; reason: string; cancelledAt: Temporal.Instant };

export function describeCourse(status: CourseStatus): string {

switch (status.status) {

case "DRAFT":
return `Created by ${status.createdBy} at ${status.createdAt}`;

case "PUBLISHED":
return `Published at ${status.publishedAt} with syllabus: ${status.syllabus}`;

case "ACTIVE":
return status.enrolledCount > 0
? `In progress with ${status.enrolledCount} students enrolled`
: `In progress not yet enrolled`;

case "ARCHIVED":
return `Archived at ${status.archivedAt} with final enrollment count: ${status.finalEnrollmentCount}`;

case "CANCELLED":
return `Cancelled: ${status.reason}`;

default: {
const _check: never = status;
throw new Error(`Unhandled status: ${JSON.stringify(_check)}`);
}
}
}