import { useMemo, useState } from "react";
import { business, services, staff } from "./data";
import { getSlots, makeRef, validate } from "./utils";
import { useLocalStorage } from "./useLocalStorage";
import Stepper from "./components/Stepper";
import ServiceList from "./components/ServiceList";
import Calendar from "./components/Calendar";
import TimeSlots from "./components/TimeSlots";
import BookingForm from "./components/BookingForm";
import Summary from "./components/Summary";
import Confirmation from "./components/Confirmation";
import MyBookings from "./components/MyBookings";

const emptyForm = { name: "", phone: "", email: "", notes: "", staff: "any" };

export default function App() {
  const [tab, setTab] = useState("book"); // "book" | "mine"
  const [step, setStep] = useState(0); // 0 service, 1 date+time, 2 details, 3 done
  const [serviceId, setServiceId] = useState(null);
  const [date, setDate] = useState(null);
  const [start, setStart] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [bookings, setBookings] = useLocalStorage("barbershop-bookings", []);
  const [lastBooking, setLastBooking] = useState(null);

  const service = services.find((s) => s.id === serviceId) || null;
  const slots = useMemo(
    () => (service && date ? getSlots(date, service, bookings) : []),
    [service, date, bookings]
  );

  const upcoming = bookings.filter((b) => b.status === "confirmed").length;

  const chooseService = (id) => {
    setServiceId(id);
    setStart(null); // a longer service may not fit the old time
    setStep(1);
  };

  const chooseDate = (key) => {
    setDate(key);
    setStart(null);
  };

  const submit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    const booking = {
      ref: makeRef(),
      serviceId: service.id,
      serviceName: service.name,
      price: service.price,
      minutes: service.minutes,
      date,
      start,
      staff: staff.find((s) => s.id === form.staff)?.name ?? "No preference",
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      notes: form.notes.trim(),
      status: "confirmed",
      createdAt: Date.now(),
    };
    setBookings((list) => [booking, ...list]);
    setLastBooking(booking);
    setStep(3);
  };

  const reset = () => {
    setServiceId(null);
    setDate(null);
    setStart(null);
    setForm(emptyForm);
    setErrors({});
    setStep(0);
  };

  const cancelBooking = (ref) =>
    setBookings((list) => list.map((b) => (b.ref === ref ? { ...b, status: "cancelled" } : b)));

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">B</span>
          <div>
            <p className="brand-name">{business.name}</p>
            <p className="brand-sub">{business.address}</p>
          </div>
        </div>
        <nav className="tabs" aria-label="Sections">
          <button className={tab === "book" ? "is-active" : ""} onClick={() => setTab("book")}>
            Book
          </button>
          <button className={tab === "mine" ? "is-active" : ""} onClick={() => setTab("mine")}>
            My bookings {upcoming > 0 && <span className="badge">{upcoming}</span>}
          </button>
        </nav>
      </header>

      {tab === "mine" ? (
        <main className="container">
          <MyBookings bookings={bookings} onCancel={cancelBooking} onBook={() => setTab("book")} />
        </main>
      ) : (
        <main className="container">
          <section className="intro">
            <h1>{business.tagline}</h1>
            <p>Pick a service, choose a free time and you're set. No account needed.</p>
          </section>

          {step < 3 && <Stepper step={step} onJump={(s) => s < step && setStep(s)} />}

          {step === 3 ? (
            <Confirmation booking={lastBooking} onNew={reset} onViewAll={() => setTab("mine")} />
          ) : (
            <div className="layout">
              <div className="panel">
                {step === 0 && <ServiceList services={services} selected={serviceId} onSelect={chooseService} />}

                {step === 1 && (
                  <>
                    <h2 className="panel-title">Choose a date</h2>
                    <Calendar selected={date} onSelect={chooseDate} />
                    {date && (
                      <>
                        <h2 className="panel-title mt">Choose a time</h2>
                        <TimeSlots slots={slots} selected={start} onSelect={setStart} />
                      </>
                    )}
                    <div className="actions">
                      <button className="btn ghost" onClick={() => setStep(0)}>
                        Back
                      </button>
                      <button className="btn" disabled={start === null} onClick={() => setStep(2)}>
                        Continue
                      </button>
                    </div>
                  </>
                )}

                {step === 2 && (
                  <BookingForm
                    form={form}
                    errors={errors}
                    staff={staff}
                    onChange={(field, value) => {
                      setForm((f) => ({ ...f, [field]: value }));
                      if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
                    }}
                    onBack={() => setStep(1)}
                    onSubmit={submit}
                  />
                )}
              </div>

              <Summary service={service} date={date} start={start} />
            </div>
          )}
        </main>
      )}

      <footer className="footer">
        Demo project by Jayson Rusia · React, hooks, localStorage ·{" "}
        <a href="/">Back to portfolio</a>
      </footer>
    </div>
  );
}
