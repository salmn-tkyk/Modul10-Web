import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { TaskModule } from './task/task.module.js';
import { StudentModule } from './student/student.module.js';

@Module({
  imports: [TaskModule, StudentModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
