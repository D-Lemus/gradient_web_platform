// Connects the landing page's login and sign-up modals to Supabase Auth.
import { supabase } from '../lib/supabase.js'

const MESSAGES = {
  invalid_credentials: 'Email o contraseña incorrectos.',
  email_not_confirmed: 'Confirma tu correo antes de ingresar.',
  user_already_exists: 'Ya existe una cuenta con ese email.',
  email_exists: 'Ya existe una cuenta con ese email.',
  weak_password: 'La contraseña debe tener al menos 8 caracteres.',
  over_request_rate_limit: 'Demasiados intentos. Espera un momento.',
}

function errorText(error) {
  return MESSAGES[error?.code] ?? 'Algo salió mal. Intenta de nuevo.'
}

function bindForm(form, onSubmit) {
  if (!form) return
  const msg = form.querySelector('.modal-msg')
  const button = form.querySelector('button[type="submit"]')

  const show = (text, kind = 'info') => {
    msg.textContent = text
    msg.dataset.kind = kind
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    button.disabled = true
    show('')
    try {
      await onSubmit(new FormData(form), show)
    } catch (error) {
      show(errorText(error), 'error')
    } finally {
      button.disabled = false
    }
  })
}

bindForm(document.getElementById('loginForm'), async (data) => {
  const { error } = await supabase.auth.signInWithPassword({
    email: data.get('email').trim(),
    password: data.get('password'),
  })
  if (error) throw error
  window.location.assign('/dashboard')
})

bindForm(document.getElementById('signupForm'), async (data, show) => {
  const { data: result, error } = await supabase.auth.signUp({
    email: data.get('email').trim(),
    password: data.get('password'),
    options: { data: { nombre: data.get('nombre').trim() } },
  })
  if (error) throw error
  if (result.session) {
    window.location.assign('/portal')
  } else {
    // The cloud project asks new users to confirm their email first.
    show('Te enviamos un correo para confirmar tu cuenta.')
  }
})

// Someone already logged in goes straight to their dashboard from the navbar.
supabase.auth.getSession().then(({ data: { session } }) => {
  const cta = document.querySelector('.nav-cta')
  if (session && cta) {
    cta.href = '/dashboard'
    cta.querySelector('span').textContent = 'Mi panel'
  }
})
