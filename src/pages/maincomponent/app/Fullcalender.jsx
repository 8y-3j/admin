import { Fragment, useEffect, useRef, useState } from 'react';
import { Button, Card, Col, Form, Modal, Row } from 'react-bootstrap';
import ALLImages from '../../common/arreydata/Imagedata';
import Pageheader from '../../layout/layoutpages/Pageheader';
import { EventTypes } from '../../common/arreydata/Commondata';


import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin, { Draggable } from "@fullcalendar/interaction";


const curDate = new Date();
const curYear = curDate.getFullYear();
const curMonth = curDate.getMonth() + 1;

const sptCalendarEvents = {
  id: 1,
  events: [
    {
      id: '1',
      start: new Date(curYear, curMonth - 1, 2),
      end: new Date(curYear, curMonth - 1, 3),
      title: 'Spruko Meetup',
      className: 'bg-secondary-transparent',
      description: 'All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary',
    },
    {
      id: '2',
      start: new Date(curYear, curMonth - 1, 17),
      end: new Date(curYear, curMonth - 1, 17),
      title: 'Design Review',
      className: 'bg-info-transparent',
      description: 'All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary',
    },
    {
      id: '3',
      start: new Date(curYear, curMonth - 1, 13),
      end: new Date(curYear, curMonth - 1, 13),
      title: 'Lifestyle Conference',
      className: 'bg-primary-transparent',
      description: 'All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary',
    },
    {
      id: '4',
      start: new Date(curYear, curMonth - 1, 21),
      end: new Date(curYear, curMonth - 1, 21),
      title: 'Team Weekly Brownbag',
      className: 'bg-warning-transparent',
      description: 'All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary',
    },
    {
      id: '5',
      start: new Date(curYear, curMonth - 1, 4, 10, 0, 0),
      end: new Date(curYear, curMonth - 1, 6, 15, 0, 0),
      title: 'Music Festival',
      className: 'bg-success-transparent',
      description: 'All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary',
    },
    {
      id: '6',
      start: new Date(curYear, curMonth - 1, 23, 13, 0, 0),
      end: new Date(curYear, curMonth - 1, 25, 18, 30, 0),
      title: "Attend Lea's Wedding",
      className: 'bg-success-transparent',
      description: 'All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary',
    },
  ],
};

const sptBirthdayEvents = {
  id: 2,
  className: 'bg-info-transparent',
  textColor: '#fff',
  events: [
    {
      id: '7',
      start: new Date(curYear, curMonth - 1, 4),
      end: new Date(curYear, curMonth - 1, 4),
      title: "Harcates Birthday",
      description: 'All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary',
    },
    {
      id: '8',
      start: new Date(curYear, curMonth - 1, 28),
      end: new Date(curYear, curMonth - 1, 28),
      title: "Bunnysin's Birthday",
      description: 'All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary',
    },
    {
      id: '9',
      start: new Date(curYear, curMonth - 1, 31),
      end: new Date(curYear, curMonth - 1, 31),
      title: "Lee shin's Birthday",
      description: 'All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary',
    },
    {
      id: '10',
      start: new Date(curYear, 11 - 1, 11),
      end: new Date(curYear, 11 - 1, 11),
      title: "Shinchan's Birthday",
      description: 'All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary',
    },
  ],
};

const sptHolidayEvents = {
  id: 3,
  className: 'bg-danger-transparent',
  textColor: '#fff',
  events: [
    {
      id: '11',
      start: new Date(curYear, curMonth - 1, 5),
      end: new Date(curYear, curMonth - 1, 8),
      title: 'Festival Day',
    },
    {
      id: '12',
      start: new Date(curYear, curMonth - 1, 18),
      end: new Date(curYear, curMonth - 1, 19),
      title: 'Memorial Day',
    },
    {
      id: '13',
      start: new Date(curYear, curMonth - 1, 25),
      end: new Date(curYear, curMonth - 1, 26),
      title: 'Diwali',
    },
  ],
};

const sptOtherEvents = {
  id: 4,
  className: 'bg-info-transparent',
  textColor: '#fff',
  events: [
    {
      id: '14',
      start: new Date(curYear, curMonth - 1, 7),
      end: new Date(curYear, curMonth - 1, 9),
      title: 'My Rest Day',
    },
    {
      id: '15',
      start: new Date(curYear, curMonth - 1, 29),
      end: new Date(curYear, curMonth - 1, 31),
      title: 'My Rest Day',
    },
  ],
};

const Fullcalender = () => {

  const [events, setEvents] = useState([
    ...sptCalendarEvents.events,
    ...sptBirthdayEvents.events,
    ...sptHolidayEvents.events,
    ...sptOtherEvents.events,
  ]);

  const [selectedEvent, setSelectedEvent] = useState(null);

  const [showModal, setShowModal] = useState(false);

  const calendarRef = useRef(null);

  const handleModalClose = () => {
    setSelectedEvent(null);
    setShowModal(false);
  };

  const handleEventClick = (info) => {
    setSelectedEvent(info.event);
    setShowModal(true);
    if (window.confirm(`Are you sure you want to delete the event '${info.event.title}'`)) {
      info.event.remove();
    }
  };

  const handleFormSubmit = (formData) => {
    const updatedEvents = events.map((event) =>
      event.id === selectedEvent?.id
        ? {
          ...event,
          title: formData.title,
          start: new Date(formData.start),
          end: new Date(formData.end),
          description: formData.description,
        }
        : event
    );

    console.log('Before update:', events);
    setEvents(updatedEvents);
    console.log('After update:', updatedEvents);

    setSelectedEvent(null);
    setShowModal(false);
  };

  const formatDate = (date) => {
    return date ? date.toLocaleDateString('en-US') : '';
  };



  useEffect(() => {
    const draggableEl = document.getElementById('external-events');
    const calendarApi = calendarRef.current?.getApi();

    if (draggableEl && calendarApi) {
      new Draggable(draggableEl, {
        itemSelector: '.fc-event',
        eventData: function (eventEl) {
          const title = eventEl.querySelector('.fc-event-main')?.textContent;
          const id = eventEl.getAttribute('data');
          const classValue = eventEl.getAttribute('class');
          return {
            title: title || '',
            id: id,
            className: classValue,
          };
        },
      });
    }
  }, []);


  let eventGuid = 0;
  function createEventId() {
    return(eventGuid++);
  }

  const handleDateSelect = (selectInfo) => {
    const title = prompt('Please enter a new title for your event');
    const calendarApi = selectInfo.view.calendar;

    calendarApi.unselect();

    if (title) {
      calendarApi.addEvent({
        id: createEventId(),
        title,
        start: selectInfo.startStr,
        end: selectInfo.endStr,
        allDay: selectInfo.allDay,
      });
    }
  };
  return (
    <Fragment>
      <Pageheader homepage='Full Calendar' activepage='Apps' page='Full Calendar' />
      <Row>
        <Col xl={9}>
          <Card className="custom-card">
            <Card.Header className="justify-content-between">
              <div className="card-title">All Events</div>
              <Button className="btn-wave"><i className="ri-add-line align-middle me-1 fw-medium d-inline-block"></i>Create New Event</Button>
            </Card.Header>
            <Card.Body className="p-0">
              <div id="external-events" className="border-bottom p-3 d-flex align-items-center justify-content-between flex-wrap gap-1">
                {EventTypes.map((event, index) => (
                  <div
                    key={index}
                    className={`fc-event fc-h-event fc-daygrid-event fc-daygrid-block-event ${event.bg}`}
                    data-classname={event.bg}
                  >
                    <div className={`fc-event-main ${event.mainTextClassName}`}>{event.title}</div>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
          <Card className="custom-card">
            <Card.Header>
              <div className="card-title">Full Calendar</div>
            </Card.Header>
            <Card.Body>
              <FullCalendar ref={calendarRef}
                plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                headerToolbar={{
                  left: 'prev,next today',
                  center: 'title',
                  right: 'dayGridMonth,timeGridWeek,timeGridDay',
                }}
                initialView="dayGridMonth"
                editable={true}
                selectable={true}
                selectMirror={true}
                dayMaxEvents={true}
                eventClick={handleEventClick}
                events={events}
                droppable={true}
                eventReceive={(info) => console.log('Event dropped onto calendar:', info)}
                select={handleDateSelect}
              />
              <Modal show={showModal} onHide={handleModalClose}>
                <Modal.Header closeButton>
                  <Modal.Title as="h6" className='modal-title'>Edit Event</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Form onSubmit={(e) => e.preventDefault()}>
                    <Form.Group controlId="formTitle">
                      <Form.Label>Title</Form.Label>
                      <Form.Control
                        type="text"
                        defaultValue={selectedEvent?.title || ''}
                        onChange={(e) => setSelectedEvent({ ...selectedEvent, title: e.target.value })}
                      />
                    </Form.Group>

                    <Form.Group controlId="formStart">
                      <Form.Label>Start Date</Form.Label>
                      <Form.Control
                        type="text"
                        defaultValue={formatDate(selectedEvent?.start)}
                        onChange={(e) => setSelectedEvent({ ...selectedEvent, start: new Date(e.target.value) })}
                      />
                    </Form.Group>

                    <Form.Group controlId="formEnd">
                      <Form.Label>End Date</Form.Label>
                      <Form.Control
                        type="text"
                        defaultValue={formatDate(selectedEvent?.end)}
                        onChange={(e) => setSelectedEvent({ ...selectedEvent, end: new Date(e.target.value) })}
                      />
                    </Form.Group>

                    <Form.Group controlId="formDescription">
                      <Form.Label>Description</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        defaultValue={selectedEvent?.description || ''}
                        onChange={(e) => setSelectedEvent({ ...selectedEvent, description: e.target.value })}
                      />
                    </Form.Group>

                    <Button variant="primary" type="submit" className='mt-3' onClick={() => handleFormSubmit(selectedEvent)}>
                      Save Changes
                    </Button>
                  </Form>
                </Modal.Body>
              </Modal>
            </Card.Body>
          </Card>
        </Col>
        <Col xl={3}>
          <Card className="custom-card">
            <Card.Body>
              <div className="p-3">
                <div className="d-flex align-items-center justify-content-between">
                  <h6 className="fw-medium">
                    Activity :
                  </h6>
                  <Button variant='primary-light' size='sm' className="btn-wave">View All</Button>
                </div>
              </div>
              <div className="p-3 border-bottom" id="full-calendar-activity">
                <ul className="list-unstyled mb-0 fullcalendar-events-activity">
                  <li>
                    <div className="d-flex align-items-center justify-content-between flex-wrap">
                      <p className="mb-1 fw-medium">
                        Monday, Jan 1,2023
                      </p>
                      <span className="badge bg-light text-default mb-1">12:00PM - 1:00PM</span>
                    </div>
                    <p className="mb-0 text-muted fs-12">
                      Meeting with a client about new project requirement.
                    </p>
                  </li>
                  <li>
                    <div className="d-flex align-items-center justify-content-between flex-wrap">
                      <p className="mb-1 fw-medium">
                        Thursday, Dec 29,2022
                      </p>
                      <span className="badge bg-success mb-1">Completed</span>
                    </div>
                    <p className="mb-0 text-muted fs-12">
                      Birthday party of niha suka
                    </p>
                  </li>
                  <li>
                    <div className="d-flex align-items-center justify-content-between flex-wrap">
                      <p className="mb-1 fw-medium">
                        Wednesday, Jan 3,2023
                      </p>
                      <span className="badge bg-warning-transparent mb-1">Reminder</span>
                    </div>
                    <p className="mb-0 text-muted fs-12">
                      WOrk taget for new project is completing
                    </p>
                  </li>
                  <li>
                    <div className="d-flex align-items-center justify-content-between flex-wrap">
                      <p className="mb-1 fw-medium">
                        Friday, Jan 20,2023
                      </p>
                      <span className="badge bg-light text-default mb-1">06:00PM - 09:00PM</span>
                    </div>
                    <p className="mb-0 text-muted fs-12">
                      Watch new movie with family
                    </p>
                  </li>
                  <li>
                    <div className="d-flex align-items-center justify-content-between flex-wrap">
                      <p className="mb-1 fw-medium">
                        Saturday, Jan 07,2023
                      </p>
                      <span className="badge bg-danger-transparent mb-1">Due Date</span>
                    </div>
                    <p className="mb-0 text-muted fs-12">
                      Last day to pay the electricity bill and water bill.need to check the bank details.
                    </p>
                  </li>
                </ul>
              </div>
              <div className="p-3">
                <img src={ALLImages('media81')} alt="" />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Fragment>
  );
};

export default Fullcalender;