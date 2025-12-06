type Props = {
  onSearch: (fd: FormData) => void;
};

export default function SearchBar({ onSearch }: Props) {
  return (
    <section className="panel" aria-label="Search filters">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          onSearch(fd);
        }}
      >
        <fieldset style={{ border: "none", padding: 0, margin: 0 }}>
          <legend className="meta" style={{ marginBottom: 8 }}>Filters</legend>
          <div className="fields">
            <input className="input" name="age_min" type="number" placeholder="Min age" />
            <input className="input" name="age_max" type="number" placeholder="Max age" />
            <input className="input" name="s_location" placeholder="Location" />
            <input className="input" name="s_religion" placeholder="Religion" />
            <input className="input" name="s_community" placeholder="Community" />
            <input className="input" name="s_caste" placeholder="Caste" />
          </div>
        </fieldset>
        <div className="row" style={{ marginTop: 12 }}>
          <button className="btn" type="submit">Search</button>
        </div>
      </form>
    </section>
  );
}
