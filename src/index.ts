import 'dotenv/config';
import { Kernel } from './core/bootstrap/Kernel';
import { Logger } from './core/utils/Logger';

async function main() {
  try {
    const kernel = new Kernel();
    await kernel.bootstrap();

    const port = parseInt(process.env.PORT || '3000', 10);
    kernel.start(port);
  } catch (error) {
    Logger.error('Fatal Error during startup', error);
    process.exit(1);
  }
}

main();
