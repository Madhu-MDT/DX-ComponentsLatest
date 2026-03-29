import { createGlobalStyle } from 'styled-components';

export const GlobalCalendarStyles = createGlobalStyle`
  .StyledCalendarWrapper {
    --fc-border-color: #eee;
    --fc-daygrid-event-dot-width: 8px;
    --fc-list-event-dot-width: 10px;
    --fc-list-event-hover-bg-color: #f5f5f5;
    --fc-highlight-color: #d1eaff;
    --fc-today-bg-color: #d1eaff;

    .fc-toolbar-title {
      font-size: 1.5rem;
      font-weight: bold;
      color: #333;
    }

    .fc-button {
      background-color: #fff;
      border: 1px solid #ccc;
      color: #333;
      text-transform: capitalize;
    }

    .fc-button-primary {
      background-color: #007bff;
      border-color: #007bff;
      color: #fff;
    }

    .fc-button-primary:hover {
      background-color: #0069d9;
      border-color: #0062cc;
    }

    .fc-daygrid-day {
      border: 1px solid #eee;
    }

    .fc-daygrid-day:hover {
      background-color: #f5f5f5;
    }

    .fc-event {
      border-radius: 4px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      cursor: pointer;
    }

    .fc-event-main {
      padding: 5px;
    }
  }
`;