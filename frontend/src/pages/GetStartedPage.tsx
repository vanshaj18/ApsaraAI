import React from "react";

const GetStartedPage: React.FC = () => {
  return (
    <main className="section-padding">
      <section className="container-max max-w-reading">
        <p className="eyebrow mb-4">Get started</p>
        <h1 className="text-page mb-5">Tell us about your goals.</h1>
        <p className="mb-10 text-body text-brand-neutral">
          Share the applications you use and the workflow you want to run. We will follow up with a starting setup.
        </p>

        <form
          className="card grid grid-cols-1 gap-6 md:grid-cols-2"
          onSubmit={(event) => event.preventDefault()}
        >
          <label className="text-nav">
            Full name
            <input className="field mt-2" name="name" placeholder="Jane Doe" />
          </label>
          <label className="text-nav">
            Work email
            <input className="field mt-2" type="email" name="email" placeholder="jane@company.com" />
          </label>
          <label className="text-nav">
            Company
            <input className="field mt-2" name="company" placeholder="Company name" />
          </label>
          <label className="text-nav">
            Team size
            <select className="field mt-2" name="teamSize" defaultValue="1-10">
              <option>1-10</option>
              <option>11-50</option>
              <option>51-200</option>
              <option>200+</option>
            </select>
          </label>
          <label className="text-nav md:col-span-2">
            What do you want to automate?
            <textarea
              className="field mt-2"
              name="goal"
              rows={5}
              placeholder="A workflow, an integration, or a reporting need"
            />
          </label>
          <div className="md:col-span-2 flex justify-end">
            <button type="submit" className="btn-primary">
              Submit
            </button>
          </div>
        </form>
      </section>
    </main>
  );
};

export default GetStartedPage;
