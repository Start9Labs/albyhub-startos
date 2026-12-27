import { sdk } from '../sdk'
import { setElectrumServer } from './setElectrumServer'
import { setLndGracePeriod } from './setLndGracePeriod'
import { setLightning } from './setLightning'
import { showSetupCode } from './showSetupCode'

export const actions = sdk.Actions.of()
  .addAction(setLightning)
  .addAction(setLndGracePeriod)
  .addAction(setElectrumServer)
  .addAction(showSetupCode)
