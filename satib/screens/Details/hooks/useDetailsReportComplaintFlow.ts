import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { useMutation } from '@tanstack/react-query';

import type { ReviewReportPayload } from '@/components/Modal';
import { complaintsApi } from '@/api/complaints';

import { LISTING_REPORT_REASONS, buildListingComplaintBody } from '../utils/listingReportComplaint';

const MODAL_TRANSITION_DELAY_MS = 180;

export function useDetailsReportComplaintFlow(itemId: string) {
  const [reportModalVisible, setReportModalVisible] = useState(false);
  const [reportFormVisible, setReportFormVisible] = useState(false);
  const [reportSuccessVisible, setReportSuccessVisible] = useState(false);
  const [reportReasonIds, setReportReasonIds] = useState<string[]>([]);
  const [reportComment, setReportComment] = useState('');
  const modalTransitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (!modalTransitionTimerRef.current) return;
      clearTimeout(modalTransitionTimerRef.current);
      modalTransitionTimerRef.current = null;
    };
  }, []);

  const queueNextModal = useCallback((openNext: () => void) => {
    if (modalTransitionTimerRef.current) {
      clearTimeout(modalTransitionTimerRef.current);
      modalTransitionTimerRef.current = null;
    }
    modalTransitionTimerRef.current = setTimeout(() => {
      openNext();
      modalTransitionTimerRef.current = null;
    }, MODAL_TRANSITION_DELAY_MS);
  }, []);

  const reportComplaintMutation = useMutation({
    mutationFn: (payload: ReviewReportPayload) => {
      if (payload.reasons.length === 0) {
        return Promise.reject(new Error('report-no-reasons'));
      }
      return complaintsApi.createComplaint(buildListingComplaintBody(itemId, payload, LISTING_REPORT_REASONS));
    },
    onSuccess: () => {
      setReportFormVisible(false);
      setReportReasonIds([]);
      setReportComment('');
      queueNextModal(() => setReportSuccessVisible(true));
    },
    onError: () => {
      Alert.alert('Ошибка', 'Не удалось отправить жалобу. Попробуйте ещё раз.');
    },
  });

  const onPressReport = useCallback(() => {
    setReportModalVisible(true);
  }, []);

  return {
    LISTING_REPORT_REASONS,
    reportModalVisible,
    setReportModalVisible,
    reportFormVisible,
    setReportFormVisible,
    reportSuccessVisible,
    setReportSuccessVisible,
    reportReasonIds,
    setReportReasonIds,
    reportComment,
    setReportComment,
    reportComplaintMutation,
    queueNextModal,
    onPressReport,
  };
}
