CREATE DATABASE IF NOT EXISTS test0420 DEFAULT CHARACTER SET utf8mb4 DEFAULT COLLATE utf8mb4_unicode_ci;
USE test0420;

CREATE TABLE IF NOT EXISTS category (
  id          BIGINT       NOT NULL AUTO_INCREMENT COMMENT '分类ID，主键',
  name        VARCHAR(50)  NOT NULL                COMMENT '分类名称，如工作、学习、生活',
  color       VARCHAR(20)  NULL                    COMMENT '分类标签颜色，十六进制色值，如 #f44336',
  created_at  DATETIME     NOT NULL DEFAULT NOW()  COMMENT '创建时间',
  PRIMARY KEY (id)
) COMMENT = '任务分类表';

CREATE TABLE IF NOT EXISTS todo (
  id          BIGINT       NOT NULL AUTO_INCREMENT  COMMENT '任务ID，主键',
  title       VARCHAR(200) NOT NULL                 COMMENT '任务标题',
  description TEXT         NULL                     COMMENT '任务详细描述',
  status      TINYINT      NOT NULL DEFAULT 0       COMMENT '任务状态：0=待办，1=已完成',
  priority    TINYINT      NOT NULL DEFAULT 1       COMMENT '优先级：0=低，1=中，2=高',
  due_date    DATE         NULL                     COMMENT '截止日期',
  category_id BIGINT       NULL                     COMMENT '所属分类ID，关联 category.id，分类删除后置为 NULL',
  created_at  DATETIME     NOT NULL DEFAULT NOW()   COMMENT '创建时间',
  updated_at  DATETIME     NOT NULL DEFAULT NOW() ON UPDATE NOW() COMMENT '最后更新时间',
  PRIMARY KEY (id),
  FOREIGN KEY (category_id) REFERENCES category(id) ON DELETE SET NULL
) COMMENT = '待办任务表';
