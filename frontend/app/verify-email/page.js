import VerifyEmailStatus from "../../components/VerifyEmailStatus";

export default function VerifyEmailPage({ searchParams }) {
  return <VerifyEmailStatus token={searchParams?.token || ""} />;
}
