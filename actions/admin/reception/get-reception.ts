'use server'

import { getPendingAllRequest } from "./all/get-pending-all-request";
import { getPendingCourseRequestsPaginated } from "./course/getPendingCourseRequestsPaginated";
import { getPendingAssignmentRequestPaginated } from "./assignment/get-pending-assignment-request-paginated";
import { getPendingLessonRequestsPaginated } from "./lesson/get-pending-lesson-request-paginated";
import { getPendingUpgradeRequestsPaginated } from "./upgrade/get-pending-upgrade-request-paginated";


type ReceptionResult = {
  items: any[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export const getReception = async (
  type: string,
  status: string,
  page = 1
): Promise<ReceptionResult> => {

  let items: ReceptionResult;

  switch (type) {

    case "courses": {
      items = await getPendingCourseRequestsPaginated(
        status,
        page,
        5
      );
      break;
    }

    case "lessons": {
      items = await getPendingLessonRequestsPaginated(
        status,
        page,
        5
      );
      break;
    }

    case "assignments": {
      items = await getPendingAssignmentRequestPaginated(
        status,
        page,
        5
      );
      break;
    }

    case "upgrade-requests": {
      items = await getPendingUpgradeRequestsPaginated(
        status,
        page,
        5
      );
      break;
    }

    default: {
      items = await getPendingAllRequest(
        status,
        page,
        5
      );
    }
  }

  return items;
};