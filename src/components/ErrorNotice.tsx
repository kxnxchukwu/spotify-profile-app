const ErrorNotice = ({ error }: { error: Error }) => (
  <p className="empty-notice" role="alert">
    Couldn&apos;t load this from Spotify. {error.message}
  </p>
);

export default ErrorNotice;
