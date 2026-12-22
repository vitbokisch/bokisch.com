import { copyText } from './copy'

export default function CopyEmail(props: { email: string }) {
  return (
    <button
      type="button"
      class="btn btn--on-lamp"
      onClick={() => copyText(props.email, 'Email address copied')}
    >
      Copy address
    </button>
  )
}
