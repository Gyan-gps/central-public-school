import { PageHero } from "@/components/shared/PageHero";

export function TcVerificationPage() {
  return (
    <main>
      <PageHero
        eyebrow="Student services"
        title="TC Verification"
        description="Verify a transfer certificate issued by Central Public School."
      />
      <section className="verification">
        <div className="container">
          <form>
            <h2>Verify certificate</h2>
            <p>
              Enter the certificate number and the student&apos;s date of birth
              to continue.
            </p>
            <label>
              Certificate number
              <input required name="certificateNumber" />
            </label>
            <label>
              Date of birth
              <input required type="date" name="dateOfBirth" />
            </label>
            <button type="submit">Verify certificate</button>
          </form>
        </div>
      </section>
    </main>
  );
}
