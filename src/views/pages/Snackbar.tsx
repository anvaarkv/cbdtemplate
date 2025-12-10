import BreadCrumb from '@/components/shared/BreadCrumb'
import { useSnackbar } from 'notistack'

const SnackBar = () => {
  const { enqueueSnackbar, closeSnackbar } = useSnackbar()
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Snackbar" items={['Pages', 'Snackbar']} />

      {/* Snackbar */}
      <section className="white-box">
        <div className="flex flex-col gap-6">
          <div className="n20-box">
            <h4 className="bb-dashed-n40">Simple</h4>
            <div className="flex justify-center gap-4 flex-wrap lg:gap-6">
              <button onClick={() => enqueueSnackbar('This is Info message', { variant: 'default' })} className="btn-default">
                Default
              </button>
              <button onClick={() => enqueueSnackbar('This is Info message', { variant: 'info' })} className="btn-info">
                Info
              </button>
              <button onClick={() => enqueueSnackbar('This is Success message', { variant: 'success' })} className="btn-success">
                Success
              </button>
              <button onClick={() => enqueueSnackbar('This is Warning message', { variant: 'warning' })} className="btn-warning">
                Warning
              </button>
              <button onClick={() => enqueueSnackbar('This is Error message', { variant: 'error' })} className="btn-error">
                Error
              </button>
            </div>
          </div>
          <div className="n20-box">
            <h4 className="bb-dashed-n40">With Action</h4>
            <div className="flex justify-center gap-4 flex-wrap lg:gap-6">
              <button
                onClick={() =>
                  enqueueSnackbar('This is Info message', {
                    variant: 'default',
                    action: (
                      <div className="flex gap-2">
                        <button className="text-primary-300 text-sm">Undo</button>{' '}
                        <button onClick={() => closeSnackbar()} className="text-neutral-0 text-sm">
                          Dismis
                        </button>
                      </div>
                    )
                  })
                }
                className="btn-default"
              >
                Default
              </button>
              <button
                onClick={() =>
                  enqueueSnackbar('This is Info message', {
                    variant: 'info',
                    action: (
                      <div className="flex gap-2">
                        <button className="text-primary-300 text-sm">Undo</button>{' '}
                        <button onClick={() => closeSnackbar()} className="text-neutral-0 text-sm">
                          Dismis
                        </button>
                      </div>
                    )
                  })
                }
                className="btn-info"
              >
                Info
              </button>
              <button
                onClick={() =>
                  enqueueSnackbar('This is Success message', {
                    variant: 'success',
                    action: (
                      <div className="flex gap-2">
                        <button className="text-primary-300 text-sm">Undo</button>{' '}
                        <button onClick={() => closeSnackbar()} className="text-neutral-0 text-sm">
                          Dismis
                        </button>
                      </div>
                    )
                  })
                }
                className="btn-success"
              >
                Success
              </button>
              <button
                onClick={() =>
                  enqueueSnackbar('This is Warning message', {
                    variant: 'warning',
                    action: (
                      <div className="flex gap-2">
                        <button className="text-primary-300 text-sm">Undo</button>{' '}
                        <button onClick={() => closeSnackbar()} className="text-neutral-0 text-sm">
                          Dismis
                        </button>
                      </div>
                    )
                  })
                }
                className="btn-warning"
              >
                Warning
              </button>
              <button
                onClick={() =>
                  enqueueSnackbar('This is Error message', {
                    variant: 'error',
                    action: (
                      <div className="flex gap-2">
                        <button className="text-primary-300 text-sm">Undo</button>{' '}
                        <button onClick={() => closeSnackbar()} className="text-neutral-0 text-sm">
                          Dismis
                        </button>
                      </div>
                    )
                  })
                }
                className="btn-error"
              >
                Error
              </button>
            </div>
          </div>

          <div className="n20-box">
            <h4 className="bb-dashed-n40">AnchorOrigin</h4>
            <div className="flex justify-center flex-wrap gap-4 lg:gap-6">
              <button onClick={() => enqueueSnackbar('This is Success message', { variant: 'success', anchorOrigin: { vertical: 'top', horizontal: 'left' } })} className="btn-default-text">
                Top Left
              </button>
              <button onClick={() => enqueueSnackbar('This is Success message', { variant: 'success', anchorOrigin: { vertical: 'top', horizontal: 'center' } })} className="btn-default-text">
                Top Center
              </button>
              <button onClick={() => enqueueSnackbar('This is Success message', { variant: 'success', anchorOrigin: { vertical: 'top', horizontal: 'right' } })} className="btn-default-text">
                Top Right
              </button>
              <button onClick={() => enqueueSnackbar('This is Success message', { variant: 'success', anchorOrigin: { vertical: 'bottom', horizontal: 'left' } })} className="btn-default-text">
                Bottom Left
              </button>
              <button onClick={() => enqueueSnackbar('This is Success message', { variant: 'success', anchorOrigin: { vertical: 'bottom', horizontal: 'center' } })} className="btn-default-text">
                Bottom Center
              </button>
              <button onClick={() => enqueueSnackbar('This is Success message', { variant: 'success', anchorOrigin: { vertical: 'bottom', horizontal: 'right' } })} className="btn-default-text">
                Bottom Right
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default SnackBar
